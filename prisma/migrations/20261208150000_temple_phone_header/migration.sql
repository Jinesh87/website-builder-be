-- Temple Connect: the site header squeezed the temple name to one word per line on phones
-- (worst with a wide uploaded logo). Adds the phone-size header rules (also in the template seed)
-- to every Temple Connect site header and its live published version. Data only; safe to re-run.

UPDATE "websites"
SET "header" = jsonb_set("header", '{imported,css}', to_jsonb(("header" #>> '{imported,css}') || chr(10) || '@container wb-site (max-width:560px){.wb-site header.nav.nav .top{font-size:12px;padding:4px 14px}.wb-site header.nav.nav .top .wrap{padding:0;gap:2px 12px}.wb-site header.nav.nav > .wrap{gap:10px;padding:8px 14px}.wb-site header.nav.nav .brand{gap:8px;min-width:0;flex:1}.wb-site header.nav.nav .brand img{height:34px;max-width:96px}.wb-site header.nav.nav .brand svg{width:34px;height:34px;flex:none}.wb-site header.nav.nav .brand span{min-width:0}.wb-site header.nav.nav .brand b{font-size:15px;line-height:1.2}.wb-site header.nav.nav .brand small{display:none}}'))
WHERE "header" #>> '{imported,html}' LIKE '%data-wb-schedule-darshan%'
  AND "header" #>> '{imported,html}' LIKE '%class="brand"%'
  AND "header" #>> '{imported,css}' NOT LIKE '%header.nav.nav .brand%';

UPDATE "website_versions"
SET "snapshot" = jsonb_set("snapshot", '{header,imported,css}', to_jsonb(("snapshot" #>> '{header,imported,css}') || chr(10) || '@container wb-site (max-width:560px){.wb-site header.nav.nav .top{font-size:12px;padding:4px 14px}.wb-site header.nav.nav .top .wrap{padding:0;gap:2px 12px}.wb-site header.nav.nav > .wrap{gap:10px;padding:8px 14px}.wb-site header.nav.nav .brand{gap:8px;min-width:0;flex:1}.wb-site header.nav.nav .brand img{height:34px;max-width:96px}.wb-site header.nav.nav .brand svg{width:34px;height:34px;flex:none}.wb-site header.nav.nav .brand span{min-width:0}.wb-site header.nav.nav .brand b{font-size:15px;line-height:1.2}.wb-site header.nav.nav .brand small{display:none}}'))
WHERE "id" IN (SELECT "liveVersionId" FROM "websites" WHERE "liveVersionId" IS NOT NULL)
  AND ("snapshot" -> 'header') #>> '{imported,html}' LIKE '%data-wb-schedule-darshan%'
  AND ("snapshot" -> 'header') #>> '{imported,html}' LIKE '%class="brand"%'
  AND ("snapshot" -> 'header') #>> '{imported,css}' NOT LIKE '%header.nav.nav .brand%';
