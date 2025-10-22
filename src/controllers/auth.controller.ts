import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { AppDataSource } from '../data-source';
import { User } from '../entities/User';
import { config } from '../config';
import { RegisterDTO } from '../dtos/register.dto';
import { plainToClass } from 'class-transformer';
import { validateOrReject } from 'class-validator';

export class AuthController {
  static async signin(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(RegisterDTO, req.body);
      await validateOrReject(dto);

      const userRepository = AppDataSource.getRepository(User);
      const user = await userRepository.findOneBy({ username: dto.username });

      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const passwordMatch = await bcrypt.compare(dto.password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username },
        config.jwtSecret,
        { expiresIn: '1h' }
      );

      res.json({ token });
    } catch (err) {
      next(err);
    }
  }

  static async signup(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = plainToClass(RegisterDTO, req.body);
      await validateOrReject(dto);

      const userRepository = AppDataSource.getRepository(User);

      const existingUser = await userRepository.findOneBy({ username: dto.username });
      if (existingUser) {
        return res.status(400).json({ errors: ['Username already exists'] });
      }

      const hashedPassword = await bcrypt.hash(dto.password, 10);

      const user = userRepository.create({
        username: dto.username,
        password: hashedPassword,
      });

      const savedUser = await userRepository.save(user);

      res.status(201).json({ id: savedUser.id, username: savedUser.username });
    } catch (err) {
      next(err);
    }
  }
}
