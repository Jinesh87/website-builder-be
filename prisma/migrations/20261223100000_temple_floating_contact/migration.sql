-- Temple Connect: Call / WhatsApp buttons pinned to the side of every page (footer.floatingContact, also in the
-- template seed). Switches them on for every copy of the template (Super Admin / client templates made from it)
-- and for the Template Studio websites those copies are designed in, so a republished copy keeps them.
-- Buttons only show once a phone or WhatsApp number is added. Websites already made are left to their owners.
-- Data only; safe to re-run.

UPDATE "website_templates"
SET "footer" = jsonb_set("footer", '{floatingContact}', '{"enabled":true,"side":"right"}'::jsonb)
WHERE "header" #>> '{imported,html}' LIKE '%data-wb-schedule-darshan%'
  AND NOT ("footer" ? 'floatingContact');

UPDATE "websites"
SET "footer" = jsonb_set("footer", '{floatingContact}', '{"enabled":true,"side":"right"}'::jsonb)
WHERE "id" IN (SELECT "sourceWebsiteId" FROM "website_templates" WHERE "sourceWebsiteId" IS NOT NULL)
  AND "header" #>> '{imported,html}' LIKE '%data-wb-schedule-darshan%'
  AND NOT ("footer" ? 'floatingContact');
