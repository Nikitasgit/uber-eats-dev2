import type { NextFunction, Request, Response } from "express";
import type { Prisma } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { sanitizeRestaurant } from "../../utility/sanitizer";

export const findRestaurants = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const filters = req.query as {
      postalcode?: string;
      topRated?: string;
    };

    const where: Prisma.RestaurantWhereInput = {
      serviceAvailable: true,
    };

    if (filters.postalcode) {
      where.postalcode = filters.postalcode;
    }

    const queryOptions: Prisma.RestaurantFindManyArgs = {
      where,
      take: 50,
    };

    if (filters.topRated === "true") {
      queryOptions.orderBy = {
        rating: "desc",
      };
      queryOptions.take = 5;
    }

    const restaurants = await prisma.restaurant.findMany(queryOptions);
    if (!restaurants || restaurants.length === 0) {
      return res.jsonError("Aucun restaurant trouvé", 404);
    }
    res.jsonSuccess(
      restaurants.map((restaurant) => sanitizeRestaurant(restaurant)),
      200
    );
  } catch (error) {
    next(error);
  }
};

export const findFood = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const filters = req.query as {
      postalcode?: string;
      readyIn?: string;
      name?: string;
    };

    const restaurantWhere: Prisma.RestaurantWhereInput = {
      serviceAvailable: true,
    };

    if (filters.postalcode) {
      restaurantWhere.postalcode = filters.postalcode;
    }

    const where: Prisma.FoodWhereInput = {
      restaurant: restaurantWhere,
    };

    if (filters.readyIn) {
      const readyInMinutes = parseInt(filters.readyIn, 10);
      if (!isNaN(readyInMinutes) && readyInMinutes > 0) {
        where.readyTime = {
          lte: readyInMinutes,
        };
      }
    }

    if (filters.name) {
      where.name = {
        contains: filters.name,
        mode: "insensitive",
      };
    }

    const queryOptions: Prisma.FoodFindManyArgs = {
      where,
      include: {
        restaurant: true,
      },
      take: 50,
    };

    const foods = await prisma.food.findMany(queryOptions);

    if (!foods || foods.length === 0) {
      return res.jsonError("Aucun plat trouvé", 404);
    }

    res.jsonSuccess(foods, 200);
  } catch (error) {
    next(error);
  }
};

export const findRestaurantById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const restaurantId = req.params.restaurantId;
    if (!restaurantId || typeof restaurantId !== "string") {
      return res.jsonError("Identifiant de restaurant invalide", 400);
    }

    const restaurant = await prisma.restaurant.findFirst({
      where: {
        id: restaurantId,
        serviceAvailable: true,
      },
    });

    if (!restaurant) {
      return res.jsonError("Restaurant non trouvé", 404);
    }

    res.jsonSuccess(sanitizeRestaurant(restaurant), 200);
  } catch (error) {
    next(error);
  }
};
