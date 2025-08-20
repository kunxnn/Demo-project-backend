// src/rights/right.controller.ts
import { Controller, Get } from '@nestjs/common';
import { WardService } from './ward.service';
import { Ward } from './entities/ward.entity';

@Controller('Ward')
export class WardController {
  constructor(private readonly WardService: WardService) {}

  @Get()
  findAll(): Promise<Ward[]> {
    return this.WardService.findAll();
  }
}
