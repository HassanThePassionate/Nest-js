import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductController } from './product/product.controller';
import { ProductService } from './product/product.service';
import { StudentsModule } from './students/students.module';
import { CustomerModule } from './customer/customer.module';
import { MynameController } from './myname/myname.controller';
import { UserRoleController } from './user-role/user-role.controller';
import { ExceptionController } from './exception/exception.controller';

@Module({
  imports: [StudentsModule, CustomerModule],
  controllers: [AppController, ProductController, MynameController, UserRoleController, ExceptionController],
  providers: [AppService, ProductService],
})
export class AppModule {}
