
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Sis } from './entities/sis.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SisService {
  constructor(
    @InjectRepository(Sis)
    private rightRepository: Repository<Sis>,
  ) {}

  async findAll(): Promise<Sis[]> {
    return await this.rightRepository.find();
  }
}
