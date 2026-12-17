import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { UserClientModule } from '../user-client/user-client.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [UserClientModule],
})
export class ProductsModule {}
