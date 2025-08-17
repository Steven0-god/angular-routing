import { Injectable } from '@angular/core';
import { Product } from './product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor() { };

  public getProducts() {
    let products: Product[];

    products = [
      new Product(1, "iPhone 16", 700),
      new Product(2, "Samsung S25", 650),
      new Product(3, "Pixel 9", 800),
      new Product(4, "iPad Pro", 900),
    ]
    
    return products;
  }
}
