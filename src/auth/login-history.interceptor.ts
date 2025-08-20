import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoginHistory } from '../log/entities/login-history.entity';
import * as UAParser from 'ua-parser-js'; 

@Injectable()
export class LoginHistoryInterceptor implements NestInterceptor {
  constructor(
    @InjectRepository(LoginHistory)
    private readonly loginHistoryRepo: Repository<LoginHistory>,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const userAgent = req.headers['user-agent'] || '';

    const parser = new UAParser.UAParser(userAgent);
    const browserName = parser.getBrowser().name || 'Unknown';
    const osName = parser.getOS().name || 'Unknown';
    const deviceType = parser.getDevice().model || osName;

    return next.handle().pipe(
      tap(async (res) => {
        await this.loginHistoryRepo.save({
          nurse_id: res?.user?.nurse_id, 
          browser: browserName,
          device: deviceType,
          status: "success",
          action : res?.action
        });
      }),
    );
  }
}
