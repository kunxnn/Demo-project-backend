import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { vascularside } from './entities/vascular-side.entity';
import { vascularsideService } from './vascular-side.service';
import { vascularsideController } from './vascular-side.controller';

@Module({
  imports: [TypeOrmModule.forFeature([vascularside])],
  controllers: [vascularsideController],
  providers: [vascularsideService],
})
export class vascularsideModule {}
