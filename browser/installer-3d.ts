/**
 * The 3D view on our Production QR installer page (runs in the installer's phone browser). It draws the release's
 * panels from assembly.json with three.js: the scanned panel lit up with its sizes on it, the rest see-through,
 * touch to turn and pinch to zoom, view buttons, cabinet or whole job, an explode slider and full screen.
 * The page carries the release's assembly.json in <script id="v3d-data">.
 * Built into dist/public/installer-3d.js by scripts/build.mjs; served at <site>/production/_assets/installer-3d.js.
 */
import {
  AmbientLight,
  Box3,
  BufferGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Float32BufferAttribute,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

type RawPanel = {
  id?: unknown;
  name?: unknown;
  cabinet?: unknown;
  cabinet_id?: unknown;
  material?: unknown;
  dimensions_mm?: unknown;
  vertices?: unknown;
  triangles?: unknown;
  edges?: unknown;
};

type Item = {
  id: string;
  name: string;
  cabinetId: string;
  size: string;
  mesh: Mesh;
  lines: LineSegments;
  center: Vector3;
  /** Corner and its three neighbours, for the size labels. */
  corner: { at: Vector3; ends: Vector3[] } | null;
  material: MeshStandardMaterial;
  lineMaterial: LineBasicMaterial;
  base: Color;
};

const LIT = new Color("#f08a24");
const WOOD = ["#d9b98c", "#c9a77a", "#e3cfae", "#b98f64", "#d4c3a3", "#a8b5bf", "#c2b8a3", "#bfa58a"];
const VIEWS: Record<string, Vector3> = {
  "3D": new Vector3(1, 0.8, 1),
  Front: new Vector3(0, 0.05, 1),
  Side: new Vector3(1, 0.05, 0),
  Top: new Vector3(0, 1, 0.001),
};

const str = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);
/** SketchUp is Z-up in mm; three.js is Y-up. */
const point = (value: unknown): Vector3 | null =>
  Array.isArray(value) && value.length === 3 && value.every((n) => typeof n === "number" && Number.isFinite(n))
    ? new Vector3(value[0], value[2], -value[1])
    : null;
const indices = (value: unknown, max: number): number[] | null =>
  Array.isArray(value) && value.every((n) => Number.isInteger(n) && n >= 0 && n < max) ? (value as number[]) : null;

function hashColor(text: string): Color {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return new Color(WOOD[Math.abs(hash) % WOOD.length]);
}

function sizeText(value: unknown): string {
  if (!Array.isArray(value) || value.length !== 3) return "";
  return `${value.map((n) => (typeof n === "number" ? Math.round(n * 10) / 10 : "?")).join(" × ")} mm`;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function buildItem(raw: RawPanel): Item | null {
  const id = str(raw.id);
  const points = Array.isArray(raw.vertices) ? raw.vertices.map(point) : [];
  if (!id || points.length < 4 || points.some((p) => !p)) return null;
  const corners = points as Vector3[];
  const triangles = indices(raw.triangles, corners.length);
  if (!triangles || triangles.length < 3 || triangles.length % 3) return null;

  const positions: number[] = [];
  for (const index of triangles) positions.push(corners[index]!.x, corners[index]!.y, corners[index]!.z);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();

  const base = hashColor(str(raw.material) ?? "panel");
  const material = new MeshStandardMaterial({ color: base.clone(), roughness: 0.85, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const mesh = new Mesh(geometry, material);
  const lineMaterial = new LineBasicMaterial({ color: "#3b2a1e", transparent: true });
  const lines = new LineSegments(new EdgesGeometry(geometry, 30), lineMaterial);
  mesh.add(lines);

  // The size labels sit on the three edges that meet at one corner.
  const edgeList = indices(raw.edges, corners.length);
  let corner: Item["corner"] = null;
  if (edgeList && edgeList.length % 2 === 0) {
    const ends: Vector3[] = [];
    for (let i = 0; i < edgeList.length; i += 2) {
      if (edgeList[i] === 0) ends.push(corners[edgeList[i + 1]!]!);
      else if (edgeList[i + 1] === 0) ends.push(corners[edgeList[i]!]!);
    }
    if (ends.length === 3) corner = { at: corners[0]!, ends };
  }

  const center = new Box3().setFromPoints(corners).getCenter(new Vector3());
  return {
    id,
    name: str(raw.name) ?? id,
    cabinetId: str(raw.cabinet_id) ?? "root",
    size: sizeText(raw.dimensions_mm),
    mesh,
    lines,
    center,
    corner,
    material,
    lineMaterial,
    base,
  };
}

function start(host: HTMLElement, items: Item[], partId: string | null): void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return; // No WebGL: the page keeps its 2D drawing.
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // Layout: stage (canvas, size labels, tapped-panel chip, full screen), view buttons, scope, explode.
  const stage = el("div", "v3d-stage");
  const labels = el("div", "v3d-labels");
  const chip = el("div", "v3d-chip");
  chip.hidden = true;
  const full = el("button", "v3d-full", "⤢");
  full.type = "button";
  full.setAttribute("aria-label", "Full screen");
  const hint = el("p", "v3d-hint", "Drag to turn · pinch to zoom · double-tap to reset · tap a panel");
  stage.append(renderer.domElement, labels, chip, full, hint);

  const tools = el("div", "v3d-tools");
  const viewButtons = Object.keys(VIEWS).map((name) => {
    const button = el("button", "v3d-btn", name);
    button.type = "button";
    button.onclick = () => look(VIEWS[name]!);
    return button;
  });
  const views = el("div", "v3d-group");
  views.append(...viewButtons);

  const selected = () => items.find((item) => item.id === current) ?? null;
  let current = partId && items.some((item) => item.id === partId) ? partId : null;
  const cabinetOf = (id: string | null) => items.find((item) => item.id === id)?.cabinetId ?? null;
  const hasCabinets = new Set(items.map((item) => item.cabinetId)).size > 1;
  let scope: "cabinet" | "job" = current && hasCabinets ? "cabinet" : "job";
  let seeThrough = Boolean(current);
  let explode = 0;

  const scopeGroup = el("div", "v3d-group");
  const scopeButtons = (["cabinet", "job"] as const).map((value) => {
    const button = el("button", "v3d-btn", value === "cabinet" ? "Cabinet" : "Whole job");
    button.type = "button";
    button.onclick = () => {
      scope = value;
      apply();
      look(VIEWS["3D"]!);
    };
    return button;
  });
  if (hasCabinets) scopeGroup.append(...scopeButtons);
  const seeButton = el("button", "v3d-btn", "See-through");
  seeButton.type = "button";
  seeButton.onclick = () => {
    seeThrough = !seeThrough;
    apply();
  };
  scopeGroup.append(seeButton);
  tools.append(views, scopeGroup);

  const explodeRow = el("label", "v3d-explode", "Explode");
  const slider = el("input", "");
  slider.type = "range";
  slider.min = "0";
  slider.max = "100";
  slider.value = "0";
  slider.oninput = () => {
    explode = Number(slider.value) / 100;
    apply();
  };
  explodeRow.append(slider);
  host.replaceChildren(stage, tools, explodeRow);
  host.hidden = false;
  document.body.classList.add("has-3d");

  const scene = new Scene();
  scene.add(new HemisphereLight("#ffffff", "#c9bba8", 1.6), new AmbientLight("#ffffff", 0.35));
  const sun = new DirectionalLight("#ffffff", 1.6);
  sun.position.set(1, 2, 1.5);
  scene.add(sun);
  for (const item of items) scene.add(item.mesh);

  const camera = new PerspectiveCamera(40, 1, 1, 100000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.screenSpacePanning = true;

  const visible = () => items.filter((item) => scope === "job" || !current || item.cabinetId === cabinetOf(current));
  const middle = () => {
    const box = new Box3();
    for (const item of visible()) box.expandByPoint(item.center);
    return box.getCenter(new Vector3());
  };

  function apply(): void {
    const shown = new Set(visible());
    const centre = middle();
    for (const item of items) {
      item.mesh.visible = shown.has(item);
      item.mesh.position.copy(item.center).sub(centre).multiplyScalar(explode * 1.2);
      const lit = item.id === current;
      // The scanned panel stays solid while another one is tapped, so it's clear where the scan started.
      const faded = seeThrough && current !== null && !lit && item.id !== partId;
      if (item.material.transparent !== faded) item.material.needsUpdate = true;
      item.material.color.copy(lit ? LIT : item.base);
      item.material.emissive.set(lit ? "#5a2600" : "#000000");
      item.material.transparent = faded;
      item.material.opacity = faded ? 0.16 : 1;
      item.material.depthWrite = !faded;
      item.lineMaterial.opacity = faded ? 0.25 : 1;
      item.lineMaterial.color.set(lit ? "#7a3300" : "#3b2a1e");
      item.mesh.renderOrder = faded ? 1 : 0;
    }
    scopeButtons.forEach((button, i) => button.classList.toggle("on", scope === (i ? "job" : "cabinet")));
    seeButton.classList.toggle("on", seeThrough);
    seeButton.hidden = !current;
    explodeRow.hidden = shown.size < 2;
    sizeLabels();
  }

  // The lit panel's three sizes, as labels that follow it on screen.
  let labelPoints: { from: Vector3; to: Vector3; node: HTMLElement }[] = [];
  function sizeLabels(): void {
    labels.replaceChildren();
    labelPoints = [];
    const item = selected();
    if (!item?.corner || !item.mesh.visible) return;
    for (const end of item.corner.ends) {
      const length = Math.round(end.distanceTo(item.corner.at) * 10) / 10;
      // Thickness is on the card; its label would sit on top of the others.
      if (length < 40) continue;
      const node = el("span", "v3d-label", String(length));
      labels.append(node);
      labelPoints.push({ from: item.corner.at, to: end, node });
    }
  }

  /** Turns the camera to `direction` and backs off just enough that every corner of what's shown fits the view. */
  function look(direction: Vector3): void {
    const box = new Box3();
    for (const item of visible()) box.expandByObject(item.mesh);
    if (box.isEmpty()) return;
    const centre = box.getCenter(new Vector3());
    const forward = direction.clone().normalize();
    // The orbit control keeps "up" as Y, so the Top view looks down from just off vertical.
    const right = new Vector3().crossVectors(new Vector3(0, 1, 0), forward).normalize();
    const upward = new Vector3().crossVectors(forward, right);
    const tanV = Math.tan((camera.fov * Math.PI) / 360);
    const tanH = tanV * camera.aspect;
    let distance = 0;
    for (const x of [box.min.x, box.max.x])
      for (const y of [box.min.y, box.max.y])
        for (const z of [box.min.z, box.max.z]) {
          const offset = new Vector3(x, y, z).sub(centre);
          const depth = offset.dot(forward);
          distance = Math.max(distance, depth + Math.abs(offset.dot(right)) / tanH, depth + Math.abs(offset.dot(upward)) / tanV);
        }
    distance *= 1.12;
    controls.target.copy(centre);
    camera.position.copy(centre).add(forward.multiplyScalar(distance));
    camera.near = Math.max(distance / 200, 0.5);
    camera.far = distance * 20;
    camera.updateProjectionMatrix();
    controls.update();
  }

  function resize(): void {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  // Tap a panel to light it up; double-tap empty space or anywhere to fit the view again.
  const raycaster = new Raycaster();
  let down: { x: number; y: number; t: number } | null = null;
  let lastTap = 0;
  renderer.domElement.addEventListener("pointerdown", (event) => {
    down = { x: event.clientX, y: event.clientY, t: performance.now() };
  });
  renderer.domElement.addEventListener("pointerup", (event) => {
    if (!down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 8 || performance.now() - down.t > 400) return;
    const now = performance.now();
    if (now - lastTap < 320) {
      lastTap = 0;
      look(VIEWS["3D"]!);
      return;
    }
    lastTap = now;
    const rect = renderer.domElement.getBoundingClientRect();
    raycaster.setFromCamera(new Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1), camera);
    const hit = raycaster.intersectObjects(visible().map((item) => item.mesh), false)[0];
    const item = hit ? items.find((candidate) => candidate.mesh === hit.object) : undefined;
    if (!item) return;
    current = item.id;
    if (!seeThrough) seeThrough = true;
    apply();
    showChip(item);
  });

  function showChip(item: Item): void {
    chip.replaceChildren();
    const text = el("span", "", "");
    text.append(el("b", "", item.name), el("small", "", item.size));
    chip.append(text);
    if (item.id !== partId) {
      const link = el("a", "", "Details");
      link.href = `?part=${encodeURIComponent(item.id)}`;
      chip.append(link);
    }
    chip.hidden = false;
  }

  full.onclick = () => {
    host.classList.toggle("is-full");
    document.body.classList.toggle("v3d-locked", host.classList.contains("is-full"));
    full.textContent = host.classList.contains("is-full") ? "✕" : "⤢";
    requestAnimationFrame(() => {
      resize();
      look(VIEWS["3D"]!);
    });
  };

  new ResizeObserver(resize).observe(stage);
  resize();
  apply();
  look(VIEWS["3D"]!);

  const projected = new Vector3();
  const a = new Vector3();
  const b = new Vector3();
  const toScreen = (v: Vector3) => [((v.x + 1) / 2) * stage.clientWidth, ((1 - v.y) / 2) * stage.clientHeight] as const;
  const loop = () => {
    controls.update();
    renderer.render(scene, camera);
    const item = selected();
    const shift = item?.mesh.position ?? new Vector3();
    for (const { from, to, node } of labelPoints) {
      a.copy(from).add(shift).project(camera);
      b.copy(to).add(shift).project(camera);
      projected.copy(a).add(b).multiplyScalar(0.5);
      const [ax, ay] = toScreen(a);
      const [bx, by] = toScreen(b);
      // Hidden off screen, behind the camera, or when its edge points at the viewer (too short to label).
      const hidden = projected.z > 1 || Math.abs(projected.x) > 1.05 || Math.abs(projected.y) > 1.05 || Math.hypot(ax - bx, ay - by) < 36;
      node.style.display = hidden ? "none" : "";
      const [x, y] = toScreen(projected);
      node.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px)`;
    }
    requestAnimationFrame(loop);
  };
  loop();
}

function main(): void {
  const host = document.getElementById("v3d");
  const source = document.getElementById("v3d-data")?.textContent;
  if (!host || !source) return;
  try {
    // The release's assembly.json, put in the page by the server.
    const data = JSON.parse(source) as { panels?: unknown };
    const items = (Array.isArray(data.panels) ? (data.panels as RawPanel[]) : []).slice(0, 3000).map(buildItem).filter((item): item is Item => item !== null);
    if (items.length) start(host, items, host.dataset.part || null);
  } catch {
    // The page keeps its 2D drawing.
  }
}

main();
