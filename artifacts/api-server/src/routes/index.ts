import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import categoriesRouter from "./categories";
import menuItemsRouter from "./menuItems";
import quotesRouter from "./quotes";
import qrCodesRouter from "./qrCodes";
import publicMenuRouter from "./publicMenu";
import analyticsRouter from "./analytics";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(categoriesRouter);
router.use(menuItemsRouter);
router.use(quotesRouter);
router.use(qrCodesRouter);
router.use(publicMenuRouter);
router.use(analyticsRouter);

export default router;
