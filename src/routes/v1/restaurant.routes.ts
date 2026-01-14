import { Router } from "express";
import {
  login,
  getProfile,
  updateProfile,
  updateServiceAvailability,
  updateCoverImages,
  addFood,
} from "../../controllers/v1";
import { authenticateMiddleware } from "../../middlewares/authentication.middleware";

const router = Router();

router.post("/login", login);
router.get("/profile", authenticateMiddleware, getProfile);
router.patch("/profile", authenticateMiddleware, updateProfile);
router.patch(
  "/profile/service-availability",
  authenticateMiddleware,
  updateServiceAvailability
);
router.patch(
  "/profile/cover-images",
  authenticateMiddleware,
  updateCoverImages
);
router.post("/food", authenticateMiddleware, addFood);

export { router as RestaurantRoute };
