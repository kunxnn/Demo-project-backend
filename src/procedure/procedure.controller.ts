
import { Controller, Get } from '@nestjs/common';
import { procedureService } from './procedure.service';
import { procedure } from './entities/procedure.entity';

@Controller('procedure')
export class procedureController {
  constructor(private readonly procedureService: procedureService) {}

  @Get()
  findAll(): Promise<procedure[]> {
    return this.procedureService.findAll();
  }
}
