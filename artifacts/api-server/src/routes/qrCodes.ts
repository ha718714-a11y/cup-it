import { Router, type IRouter } from "express";
import { db, qrCodesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateQrCodeBody,
  GetQrCodeParams,
  UpdateQrCodeParams,
  UpdateQrCodeBody,
  DeleteQrCodeParams,
  ListQrCodesResponse,
  GetQrCodeResponse,
  UpdateQrCodeResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/qr-codes", async (_req, res): Promise<void> => {
  const codes = await db.select().from(qrCodesTable).orderBy(qrCodesTable.name);
  res.json(ListQrCodesResponse.parse(codes));
});

router.post("/qr-codes", async (req, res): Promise<void> => {
  const parsed = CreateQrCodeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [code] = await db.insert(qrCodesTable).values(parsed.data).returning();
  res.status(201).json(GetQrCodeResponse.parse(code));
});

router.get("/qr-codes/:id", async (req, res): Promise<void> => {
  const params = GetQrCodeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [code] = await db.select().from(qrCodesTable).where(eq(qrCodesTable.id, params.data.id));
  if (!code) {
    res.status(404).json({ error: "QR code not found" });
    return;
  }
  res.json(GetQrCodeResponse.parse(code));
});

router.patch("/qr-codes/:id", async (req, res): Promise<void> => {
  const params = UpdateQrCodeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateQrCodeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [code] = await db.update(qrCodesTable).set(parsed.data).where(eq(qrCodesTable.id, params.data.id)).returning();
  if (!code) {
    res.status(404).json({ error: "QR code not found" });
    return;
  }
  res.json(UpdateQrCodeResponse.parse(code));
});

router.delete("/qr-codes/:id", async (req, res): Promise<void> => {
  const params = DeleteQrCodeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [deleted] = await db.delete(qrCodesTable).where(eq(qrCodesTable.id, params.data.id)).returning();
  if (!deleted) {
    res.status(404).json({ error: "QR code not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
