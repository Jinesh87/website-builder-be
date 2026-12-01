-- ARA Shops header: the general link-hover colour (dark green) made the "Cart" label invisible on the green
-- cart button. Add a hover rule that keeps it white, in sites, the template and published snapshots.
-- Only rows that have the ARA header and don't have the rule yet are touched.
UPDATE "websites"
SET "header" = regexp_replace("header"::text,
  '(\.wb-site \.wbi-[a-z0-9]+ )\.cart-btn \.badge\{display:none\}',
  '\1.cart-btn .badge{display:none}\1.cart-btn:hover{background:var(--green-2);border-color:var(--green-2);color:#fff}', 'g')::jsonb
WHERE "header"::text LIKE '%.cart-btn .badge{display:none}%' AND "header"::text NOT LIKE '%.cart-btn:hover{%';

UPDATE "website_templates"
SET "header" = regexp_replace("header"::text,
  '(\.wb-site \.wbi-[a-z0-9]+ )\.cart-btn \.badge\{display:none\}',
  '\1.cart-btn .badge{display:none}\1.cart-btn:hover{background:var(--green-2);border-color:var(--green-2);color:#fff}', 'g')::jsonb
WHERE "header"::text LIKE '%.cart-btn .badge{display:none}%' AND "header"::text NOT LIKE '%.cart-btn:hover{%';

UPDATE "website_versions"
SET "snapshot" = regexp_replace("snapshot"::text,
  '(\.wb-site \.wbi-[a-z0-9]+ )\.cart-btn \.badge\{display:none\}',
  '\1.cart-btn .badge{display:none}\1.cart-btn:hover{background:var(--green-2);border-color:var(--green-2);color:#fff}', 'g')::jsonb
WHERE "snapshot"::text LIKE '%.cart-btn .badge{display:none}%' AND "snapshot"::text NOT LIKE '%.cart-btn:hover{%';
