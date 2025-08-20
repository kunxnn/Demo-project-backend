// src/rights/right.controller.ts
import { Controller, Get } from '@nestjs/common';
import { respirationService } from './respiration.service';
import { respiration } from './entities/respiration.entity';

@Controller('respiration')
export class respirationController {
  constructor(private readonly WardService: respirationService) {}

  @Get()
  findAll(): Promise<respiration[]> {
    return this.WardService.findAll();
  }
}
