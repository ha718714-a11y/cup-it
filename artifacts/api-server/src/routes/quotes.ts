import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import {
  CreateQuoteBody,
  UpdateQuoteParams,
  UpdateQuoteBody,
  DeleteQuoteParams,
  ListQuotesResponse,
  GetRandomQuoteResponse,
  UpdateQuoteResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/quotes", async (_req, res): Promise<void> => {
  const quotes = await db.select().from(quotesTable).orderBy(quotesTable.createdAt);
  res.json(ListQuotesResponse.parse(quotes));
});

router.get("/quotes/random", async (_req, res): Promise<void> => {
  const [quote] = await db.select().from(quotesTable).orderBy(sql`RANDOM()`).limit(1);
  if (!quote) {
    res.status(404).json({ error: "No quotes found" });
    return;
  }
  res.json(GetRandomQuoteResponse.parse(quote));
});

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = CreateQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [quote] = await db.insert(quotesTable).values(parsed.data).returning();
  res.status(201).json(quote);
});

router.patch("/quotes/:id", async (req, res): Promise<void> => {
  const params = UpdateQuoteParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [quote] = await db.update(quotesTable).set(parsed.data).where(eq(quotesTable.id, params.data.id)).returning();
  if (!quote) {
    res.status(404).json({ error: "Quote not found" });
    return;
  }
  res.json(UpdateQuoteResponse.parse(quote));
});

router.delete("/quotes/:id", async (req, res): Promise<void> => {
  const params = DeleteQuoteParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db.delete(quotesTable).where(eq(quotesTable.id, params.data.id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "Quote not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
