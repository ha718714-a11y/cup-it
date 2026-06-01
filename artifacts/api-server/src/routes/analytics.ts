import { Router, type IRouter } from "express";
import { db, menuItemsTable, categoriesTable, qrCodesTable, quotesTable } from "@workspace/db";
import { eq, count, sql } from "drizzle-orm";
import { GetAnalyticsSummaryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/analytics/summary", async (_req, res): Promise<void> => {
  const [
    menuItemsCount,
    categoriesCount,
    qrCodesCount,
    quotesCount,
    availableCount,
    unavailableCount,
    byCategoryRows,
  ] = await Promise.all([
    db.select({ count: count() }).from(menuItemsTable),
    db.select({ count: count() }).from(categoriesTable),
    db.select({ count: count() }).from(qrCodesTable),
    db.select({ count: count() }).from(quotesTable),
    db.select({ count: count() }).from(menuItemsTable).where(eq(menuItemsTable.available, true)),
    db.select({ count: count() }).from(menuItemsTable).where(eq(menuItemsTable.available, false)),
    db
      .select({
        categoryName: sql<string>`COALESCE(${categoriesTable.name}, 'Uncategorized')`,
        count: count(menuItemsTable.id),
      })
      .from(menuItemsTable)
      .leftJoin(categoriesTable, eq(menuItemsTable.categoryId, categoriesTable.id))
      .groupBy(categoriesTable.name)
      .orderBy(categoriesTable.name),
  ]);

  res.json(
    GetAnalyticsSummaryResponse.parse({
      totalMenuItems: menuItemsCount[0].count,
      totalCategories: categoriesCount[0].count,
      totalQrCodes: qrCodesCount[0].count,
      totalQuotes: quotesCount[0].count,
      availableItems: availableCount[0].count,
      unavailableItems: unavailableCount[0].count,
      itemsByCategory: byCategoryRows,
    })
  );
});

export default router;
