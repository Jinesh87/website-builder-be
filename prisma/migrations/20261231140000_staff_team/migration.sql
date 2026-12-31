-- The team or department a staff member works in: project stages given to that team are theirs too.
ALTER TABLE "staff_members" ADD COLUMN "team" VARCHAR(60);
