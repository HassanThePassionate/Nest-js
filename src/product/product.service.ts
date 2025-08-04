/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private productServices = [
        {id:1,name: 'Mobile',price: 20000},
        {id:2,name: 'Readme',price: 20000},
        {id:3,name: 'Vivo' , price: 20000},
        {id:4,name: 'samsung',price: 20000},
        {id:5,name: 'iphone',price: 20000},
        {id:6,name: 'Tablet',price: 80000},
        {id:7,name: 'laptop',price: 90000},
    ]
    getAllProducts() {
        return this.productServices
    }
    getProductById(id:number) {
        return this.productServices.find((product)=> product.id === id)
    }
   getSamePrice(price: number) {
  const targetPrice = Number(price);
  return this.productServices.filter(product => product.price === targetPrice);
}

}
