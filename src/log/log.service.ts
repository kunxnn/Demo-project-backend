import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoginHistory } from './entities/login-history.entity';

@Injectable()
export class LoginHistoryService {
  constructor(
    @InjectRepository(LoginHistory)
    private readonly loginHistoryRepo: Repository<LoginHistory>,
  ) { }

  async findByNurseId(nurseId: number) {
    return await this.loginHistoryRepo.find({
      where: { nurse_id: nurseId },
      order: { date_log: 'DESC' },
    });
  }
}
