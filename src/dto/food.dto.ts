export interface CreateFoodInputs {
  name: string;
  description: string;
  category: string;
  foodType: string;
  price: number;
  images?: string[];
  restaurantId: string;
  readyTime: number;
}
