import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { join } from 'path';

@Controller()
export class AppController {
  private basePath = join(process.cwd(), 'src', 'views');

  @Get()
  getHome(@Res() res: Response) {
    return res.sendFile(join(this.basePath, 'index.html'));
  }

  @Get('login')
  getLogin(@Res() res: Response) {
    return res.sendFile(join(this.basePath, 'login.html'));
  }

  @Get('register')
  getRegister(@Res() res: Response) {
    return res.sendFile(join(this.basePath, 'register.html'));
  }

  @Get('dashboard')
  getDashboard(@Res() res: Response) {
    return res.sendFile(join(this.basePath, 'dashboard.html'));
  }
}
