import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductController } from './product/product.controller';
import { ProductService } from './product/product.service';
import { StudentsModule } from './students/students.module';
import { CustomerModule } from './customer/customer.module';

@Module({
  imports: [StudentsModule, CustomerModule],
  controllers: [AppController, ProductController],
  providers: [AppService, ProductService],
})
export class AppModule {}
