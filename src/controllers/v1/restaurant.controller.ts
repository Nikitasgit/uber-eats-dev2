import type { NextFunction, Request, Response } from "express";
import type {
  CreateFoodInputs,
  EditRestaurantInputs,
  LoginInputs,
} from "../../dto";
import { prisma } from "../../prisma/client";
import {
  generateSignature,
  isValidPassword,
  sanitizeRestaurant,
} from "../../utility";
import { uploadImagesMiddleware } from "../../middlewares";

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const body = req.body as LoginInputs;
    const restaurant = await prisma.restaurant.findUnique({
      where: { email: body.email },
    });
    if (!restaurant) return res.jsonError("Restaurant not found", 404);
    const isValid = await isValidPassword(
      body.password,
      restaurant.password,
      restaurant.salt
    );
    if (!isValid) return res.jsonError("Invalid credentials", 400);
    const token = generateSignature({
      id: restaurant.id,
      email: restaurant.email,
      ownerName: restaurant.ownerName,
      name: restaurant.name,
      foodTypes: restaurant.foodTypes,
    });
    res.jsonSuccess({ token }, 200);
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const user = req.user!;

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: user.id },
    });
    if (!restaurant) return res.jsonError("Restaurant not found", 404);
    res.jsonSuccess(sanitizeRestaurant(restaurant), 200);
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const { id } = req.user!;
    const { name, ownerName, foodTypes, address, phone } =
      req.body as EditRestaurantInputs;
    const restaurant = await prisma.restaurant.update({
      where: { id },
      data: { name, ownerName, foodTypes, address, phone },
    });
    if (!restaurant) return res.jsonError("Restaurant not found", 404);

    res.jsonSuccess(sanitizeRestaurant(restaurant), 200);
  } catch (error) {
    next(error);
  }
};

export const updateServiceAvailability = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const { id } = req.user!;

    const restaurant = await prisma.restaurant.findUnique({
      where: { id },
    });
    if (!restaurant) return res.jsonError("Restaurant not found", 404);
    const updatedRestaurant = await prisma.restaurant.update({
      where: { id },
      data: { serviceAvailable: !restaurant.serviceAvailable },
    });
    res.jsonSuccess(sanitizeRestaurant(updatedRestaurant), 200);
  } catch (error) {
    next(error);
  }
};

export const updateCoverImages = [
  uploadImagesMiddleware,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.user!;
      const restaurant = await prisma.restaurant.findUnique({
        where: { id },
      });
      if (!restaurant) return res.jsonError("Restaurant not found", 404);

      const files = req.files as Express.Multer.File[];
      const images = files.map((file) => file.filename);
      restaurant.coverImages.push(...images);

      const updatedRestaurant = await prisma.restaurant.update({
        where: { id },
        data: { coverImages: restaurant.coverImages },
      });
      res.jsonSuccess(sanitizeRestaurant(updatedRestaurant), 200);
    } catch (error) {
      next(error);
    }
  },
];

export const addFood = [
  uploadImagesMiddleware,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.user!;

      const restaurant = await prisma.restaurant.findUnique({
        where: { id },
      });
      if (!restaurant) return res.jsonError("Restaurant not found", 404);
      const body = req.body as CreateFoodInputs;
      const readyTime = Number(req.body.readyTime);
      const price = Number(req.body.price);
      const files = req.files as Express.Multer.File[];
      const images = files.map((file) => file.filename);
      const data = { ...body, readyTime, price, images, restaurantId: id };
      const food = await prisma.food.create({
        data,
      });
      res.jsonSuccess(food, 201);
    } catch (error) {
      next(error);
    }
  },
];
