import type { NextFunction, Request, Response } from "express";
import type { CreateRestaurantInputs } from "../../dto/restaurant.dto.js";
import { prisma } from "../../prisma/client.js";
import { generateSalt, hashPassword } from "../../utility/password.utility.js";
import { sanitizeRestaurant } from "../../utility/sanitizer.js";

export const registerRestaurant = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = req.body as CreateRestaurantInputs;

    const existingRestaurant = await prisma.restaurant.findUnique({
      where: { email: body.email },
    });

    if (existingRestaurant) {
      return res.jsonError("Restaurant with this email already exists", 400);
    }

    const salt = await generateSalt();
    const hashedPassword = await hashPassword(body.password, salt);

    const restaurant = await prisma.restaurant.create({
      data: { ...body, salt, password: hashedPassword },
    });
    res.jsonSuccess(sanitizeRestaurant(restaurant), 201);
  } catch (error) {
    next(error);
  }
};

export const getRestaurants = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const restaurants = await prisma.restaurant.findMany();
    if (!restaurants) {
      return res.jsonError("No restaurant found", 404);
    }
    res.jsonSuccess(
      restaurants.map((restaurant) => sanitizeRestaurant(restaurant)),
      200
    );
  } catch (error) {
    next(error);
  }
};

export const getRestaurantById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const restaurantId = req.params.restaurantId;
    if (!restaurantId || typeof restaurantId !== "string") {
      return res.jsonError("Invalid restaurant ID", 400);
    }
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });
    if (!restaurant) {
      return res.jsonError("Restaurant not found", 404);
    }
    res.jsonSuccess(sanitizeRestaurant(restaurant), 200);
  } catch (error) {
    next(error);
  }
};
