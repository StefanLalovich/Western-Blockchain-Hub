import { Router, type IRouter } from "express";
import { db, applicationsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { SubmitApplicationBody, ListApplicationsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/members/apply", async (req, res): Promise<void> => {
  const parsed = SubmitApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [application] = await db
    .insert(applicationsTable)
    .values({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      program: parsed.data.program,
      yearOfStudy: parsed.data.yearOfStudy,
      whyJoin: parsed.data.whyJoin,
      discordHandle: parsed.data.discordHandle ?? null,
    })
    .returning();

  req.log.info({ id: application.id }, "New membership application submitted");
  res.status(201).json({
    ...application,
    createdAt: application.createdAt.toISOString(),
  });
});

router.get("/members/applications", async (req, res): Promise<void> => {
  const applications = await db
    .select()
    .from(applicationsTable)
    .orderBy(desc(applicationsTable.createdAt));

  const result = ListApplicationsResponse.parse(
    applications.map((a) => ({
      ...a,
      createdAt: a.createdAt.toISOString(),
    }))
  );

  res.json(result);
});

export default router;
