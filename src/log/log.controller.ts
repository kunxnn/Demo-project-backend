import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { LoginHistoryService } from './log.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('log')
export class LoginHistoryController {
  constructor(private readonly loginHistoryService: LoginHistoryService) { }

  @UseGuards(JwtAuthGuard) // ป้องกันให้เข้าถึงได้เฉพาะคนที่ login
  @Get('me')
  async findLogbyNurseid(@Req() req: Request) {
    const data_nurse = req.user as { nurse_id: number}; 
    const nurse_id = data_nurse?.nurse_id;
    return await this.loginHistoryService.findByNurseId(nurse_id);
  }
}
