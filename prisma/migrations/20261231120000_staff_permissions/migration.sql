-- What each staff member may do, module by module (see staff-permissions.ts).
ALTER TABLE "staff_members" ADD COLUMN "permissions" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- Staff added before this could only work on support tickets: they keep exactly that.
UPDATE "staff_members" SET "permissions" = ARRAY['support.tickets'];
