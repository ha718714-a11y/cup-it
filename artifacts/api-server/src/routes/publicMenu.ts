import { Router, type IRouter } from "express";
import { db, qrCodesTable, categoriesTable, menuItemsTable, quotesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { GetPublicMenuParams, GetPublicMenuResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/public/menu/:slug", async (req, res): Promise<void> => {
  const params = GetPublicMenuParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [qrCode] = await db.select().from(qrCodesTable).where(eq(qrCodesTable.slug, params.data.slug));
  if (!qrCode) {
    res.status(404).json({ error: "QR code not found" });
    return;
  }

  const [categories, menuRows, quoteRows] = await Promise.all([
    db.select().from(categoriesTable).orderBy(categoriesTable.name),
    db
      .select({
        id: menuItemsTable.id,
        name: menuItemsTable.name,
        description: menuItemsTable.description,
        price: menuItemsTable.price,
        imageUrl: menuItemsTable.imageUrl,
        categoryId: menuItemsTable.categoryId,
        categoryName: categoriesTable.name,
        available: menuItemsTable.available,
        createdAt: menuItemsTable.createdAt,
      })
      .from(menuItemsTable)
      .leftJoin(categoriesTable, eq(menuItemsTable.categoryId, categoriesTable.id))
      .where(eq(menuItemsTable.available, true))
      .orderBy(menuItemsTable.name),
    db.select().from(quotesTable).orderBy(sql`RANDOM()`).limit(1),
  ]);

  const menuItems = menuRows.map((row) => ({ ...row, price: parseFloat(row.price) }));
  const randomQuote = quoteRows[0] ?? { id: 0, text: "Welcome!", author: null, createdAt: new Date() };

  res.json(
    GetPublicMenuResponse.parse({
      qrCode,
      categories,
      menuItems,
      randomQuote,
    })
  );
});

export default router;
