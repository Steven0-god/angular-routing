import { Component, OnInit } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product',
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class product implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService)  {}

  ngOnInit() {
    this.products = this.productService.getProducts();
  }
}
