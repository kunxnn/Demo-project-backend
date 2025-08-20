import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoginHistory } from './entities/login-history.entity';
import { LoginHistoryService } from './log.service';
import { LoginHistoryController } from './log.controller';

@Module({
  imports: [TypeOrmModule.forFeature([LoginHistory])],
  controllers: [LoginHistoryController],
  providers: [LoginHistoryService],
  exports: [LoginHistoryService, TypeOrmModule], 
})
export class LoginHistoryModule {}
