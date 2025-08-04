/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerServiceDto } from './dto/customerService.dto';
import { CustomerService } from './customer.service';


@Controller('customer')
export class CustomerController {
    constructor(private readonly CustomerService: CustomerService){}

    @Get()
    getAllCustomer() {
        return this.CustomerService.getAllCustomer()
    }

    @Post()
    addCustomer(@Body() CustomerServiceDto: CustomerServiceDto) {
    return this.CustomerService.addCustomer(CustomerServiceDto)
    }
}
