import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async register(phone: string, password: string) {
    const hash = await bcrypt.hash(password, 10);
    const u = this.repo.create({ phone, passwordHash: hash, role: 'PASSENGER' });
    return this.repo.save(u);
  }

  async validate(phone: string, password: string) {
    const u = await this.repo.findOneBy({ phone });
    if (!u) return null;
    const ok = await bcrypt.compare(password, u.passwordHash);
    return ok ? u : null;
  }

  signJwt(user: User) {
    const payload = { sub: user.id, role: user.role, phone: user.phone };
    return jwt.sign(payload, process.env.JWT_SECRET || 'change_me_in_prod', { expiresIn: '30d' });
  }
}
