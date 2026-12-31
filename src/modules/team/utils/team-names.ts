/** Team names for a dropdown: trimmed, each once ("design" and "Design" are one team), A to Z. */
export function distinctTeams(names: (string | null | undefined)[]): string[] {
  const teams = new Map<string, string>();
  for (const name of names) {
    const team = name?.trim();
    if (team && !teams.has(team.toLowerCase())) teams.set(team.toLowerCase(), team);
  }
  return [...teams.values()].sort((a, b) => a.localeCompare(b));
}
