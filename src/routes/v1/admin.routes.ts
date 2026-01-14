import { Router } from "express";
import {
  getRestaurantById,
  getRestaurants,
  registerRestaurant,
} from "../../controllers/v1";

const router = Router();



router.post("/restaurants", registerRestaurant);
router.get("/restaurants", getRestaurants);
router.get("/restaurants/:restaurantId", getRestaurantById);

export { router as AdminRoute };
