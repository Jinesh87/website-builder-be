-- Institute templates: courses and workshops managed in admin, each with its own live page.
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "instituteCourses" JSONB;
ALTER TABLE "websites" ADD COLUMN IF NOT EXISTS "instituteWorkshops" JSONB;
