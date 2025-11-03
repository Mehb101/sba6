// src/models/Product.ts
export default class Product {
  id: number;
  title: string;
  price: number;
  category: string;

  constructor(id: number, title: string, price: number, category: string) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.category = category;
  }

  displayDetails(): string {
    return `(${this.id}) ${this.title} — $${this.price.toFixed(2)} — ${this.category}`;
  }
}
