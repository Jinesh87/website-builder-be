-- Projects: the planned budget and the agreed deadline, and who approved and closed the finished project.
ALTER TABLE "projects" ADD COLUMN     "budgetPaise" INTEGER,
ADD COLUMN     "deadline" DATE,
ADD COLUMN     "closedBy" VARCHAR(160);
