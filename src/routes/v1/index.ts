import { Router } from "express";
import { AdminRoute } from "./admin.routes";
import { RestaurantRoute } from "./restaurant.routes";
import { ShoppingRoute } from "./shopping.routes";

const router = Router();

router.use("/admin", AdminRoute);
router.use("/restaurant", RestaurantRoute);
router.use("/shopping", ShoppingRoute);

export { router as V1Route };
