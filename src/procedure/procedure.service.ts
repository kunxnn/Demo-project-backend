
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { procedure } from './entities/procedure.entity';
import { Repository } from 'typeorm';

@Injectable()
export class procedureService {
  constructor(
    @InjectRepository(procedure)
    private rightRepository: Repository<procedure>,
  ) {}

  async findAll(): Promise<procedure[]> {
    return await this.rightRepository.find();
  }
}
