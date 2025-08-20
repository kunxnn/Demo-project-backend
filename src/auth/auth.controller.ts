import { Controller, Post, Request, UseGuards, Body, Res, Get, Req, UseInterceptors, Param } from '@nestjs/common';
import { AuthService } from './auth.service';
// import { LocalAuthGuard } from './local.strategy';
import { CreateNurseDto } from '../nurse/dto/create-nurse.dto';
import { NurseService } from 'src/nurse/nurse.service';
import { Response } from 'express';
import { AuthGuard } from '@nestjs/passport';
// import { FirebaseService } from '../firebase/firebase.service';
import { LoginHistoryInterceptor } from './login-history.interceptor';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(
        private authService: AuthService,
        private nurseService: NurseService,
        // private FirebaseService: FirebaseService
    ) { }

    // @UseGuards(LocalAuthGuard)
    @Post('login')
    @UseInterceptors(LoginHistoryInterceptor)
    async login(
        @Body() body: { username: string; password: string }, //ตรงนี้รับค่ามาจาก Api หรือ การทดสอบยิง Api
        @Res({ passthrough: true }) res: Response
    ) {
        const result = await this.authService.validateUser(body.username, body.password);
        if (result.code !== 200) {
            return result;
        }

        res.cookie('access_token', result.access_token, {
            httpOnly: true,
            secure: false, // ปิด secure ตอนพัฒนา
            sameSite: 'lax', //  อนุญาต cross-site ได้ใน dev
            maxAge: 1000 * 60 * 60,
        });

        return {
            code: 200,
            status: 'success',
            title: 'เข้าสู่ระบบสำเร็จ',
            text: 'โปรดรอสักครู่...',
            token: result.access_token,
            user: result.user,
            action: "เข้าสู่ระบบ"
        };
    }

    @Post('logout')
    logout(@Res() res: Response) {
        res.clearCookie('access_token', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
        });
        return res.status(200).json({
            status: "success",
            message: "ออกจากระบบสำเร็จ !!",
        });
    }

    @Post('register')
    register(@Body() dto: CreateNurseDto) {
        return this.nurseService.register(dto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('set-profile-after-login')
    getProfile(@Request() req) {
        return {
            // message: `Hello ${req.user.username}`,
            nurse_id: req.user.nurse_id,
            fullname : req.user.firstname + " " + req.user.lastname,
            type : req.user.type
        };
    }
    // @Get('facebook')
    // @UseGuards(AuthGuard('facebook'))
    // async facebookLogin() {
    // }

    // @Get('facebook/callback')
    // @UseGuards(AuthGuard('facebook'))
    // async facebookLoginCallback(@Req() req) {
    //     console.log('FACEBOOK USER:', req.user);
    //     return req.user;
    // }

    // @Post('firebase-login')
    // async firebaseLogin(@Body('token') token: string) {
    //     const decoded = await this.FirebaseService.verifyToken(token);
    //     const user = await this.FirebaseService.getUser(decoded.uid);
    //     return {
    //         uid: user.uid,
    //         email: user.email,
    //         name: user.displayName,
    //         photoURL: user.photoURL,
    //         provider: user.providerData?.[0]?.providerId,
    //     };
    // }
}