/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer';
import { CustomerServiceDto } from './dto/customerService.dto';

@Injectable()
export class CustomerService {
    private customers:Customer[] = []
    getAllCustomer() {
        return this.customers
    }

    addCustomer(customerServiceDto: CustomerServiceDto):Customer {
        const newCustomer: Customer = {
            id: Date.now(),
            ...customerServiceDto
        }
        this.customers.push(newCustomer)
        return newCustomer
    }
}
