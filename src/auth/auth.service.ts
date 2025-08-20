import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { NurseService } from 'src/nurse/nurse.service';


@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private NurseService: NurseService
  ) { }

  async validateUser(username: string, password: string): Promise<any> {
    const user = await this.NurseService.findByUsername(username);

    if (!user) { // ถ้าไม่พบ user
      return {
        code: 404,
        status: "warning",
        message: 'ไม่พบผู้ใช้งาน',
      };
    }

    const CheckMatchPasswordhash = await bcrypt.compare(password, user.nurse_password); // ถ้ารหัสผ่านไม่ตรง
    if (!CheckMatchPasswordhash) {
      return {
        code: 400,
        status: "error",
        message: 'Username หรือ Password ไม่ถูกต้อง',
      };
    }

    const { nurse_password, ...result } = user;

    const payload = {
      username: result.nurse_username,
      firstname : result.nurse_fname,
      lastname : result.nurse_lname,
      type : result.type,
      sub: result.nurse_id
    };
    const access_token = this.jwtService.sign(payload)

    return {
      code: 200,
      message: 'Pass Check',
      user: result,
      access_token: access_token
    };
  }

}
