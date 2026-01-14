import { Router } from "express";
import {
  findRestaurants,
  findFood,
  findRestaurantById,
} from "../../controllers/v1";

const router = Router();

router.get("/restaurants", findRestaurants);
router.get("/restaurants/:restaurantId", findRestaurantById);
router.get("/food", findFood);

export { router as ShoppingRoute };
