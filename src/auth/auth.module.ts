import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { LocalAuthGuard } from './local.strategy';
import { JwtStrategy } from './jwt.strategy';
import { jwtConstants } from './constants';
import { NurseModule } from 'src/nurse/nurse.module';
import { LoginHistory } from '../log/entities/login-history.entity';
import { FacebookStrategy } from './facebook.strategy';
import { FirebaseService } from '../firebase/firebase.service';

@Module({
  imports: [
    NurseModule,
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '1h' },
    }),
    TypeOrmModule.forFeature([LoginHistory])
  ],
  controllers: [AuthController],
  providers: [AuthService, LocalAuthGuard, JwtStrategy,FacebookStrategy,FirebaseService],
})
export class AuthModule {}
