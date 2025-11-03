
import { NetworkError, DataError, APIError } from "../utils/errorHandler";

const BASE_URL = "https://dummyjson.com/products";

export async function getProducts() {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new APIError("Failed to fetch products", response.status);
    }

    const data = await response.json();

    if (!data.products) {
      throw new DataError("Invalid data struct");
    }

    return data.products; 
  } catch (error: any) {
    if (error instanceof APIError || error instanceof DataError) {
      throw error;
    } else {
      throw new NetworkError("Network connection failed");
    }
  }
}
