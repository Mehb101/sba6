
import Product from "./models/product";
import { getProducts } from "./services/apiService";
import { calculateDiscount } from "./utils/discountCalculator";
import { calculateTax } from "./utils/taxCalculator";

const main = async (): Promise<void> => {
  try {

    const rawProducts: Product[] = await getProducts();

    const products: Product[] = [];

for (const p of rawProducts) {
  const product = new Product(p.id, p.title, p.price, p.category);
  products.push(product);
}


    
    products.forEach(product => {
      console.log(product.displayDetails());

      const discount = calculateDiscount(product.price, 10); 
      console.log(`Discount: $${discount.toFixed(2)}`);

 
      const tax = calculateTax(product.price, product.category);
      console.log(`Tax: $${tax.toFixed(2)}`);

    });

  } catch (error) {
 
    console.error("Error fetching products:", error);
  }
};


main();
