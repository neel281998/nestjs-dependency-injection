import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from '../logger/logger.service.js';
import { CreateUserDto, UserRole } from './dto/create-user.dto.js';
import type { User } from './interfaces/user.interface.js';

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    {
      id: 1,
      name: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
      role: UserRole.ADMIN,
    },
    {
      id: 2,
      name: 'Ananya Verma',
      email: 'ananya.verma@example.com',
      role: UserRole.USER,
    },
    {
      id: 3,
      name: 'Rohan Kapoor',
      email: 'rohan.kapoor@example.com',
      role: UserRole.MODERATOR,
    },
  ];

  private nextId = 4;

  constructor(private readonly logger: LoggerService) {}

  findAll(): User[] {
    return this.users;
  }

  findById(id: number): User {
    const user = this.users.find((item) => item.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  create(createUserDto: CreateUserDto): User {
    const newUser: User = {
      id: this.nextId++,
      name: createUserDto.name,
      email: createUserDto.email,
      role: createUserDto.role,
    };
    this.users.push(newUser);
    this.logger.log(
      'UsersService',
      `Created user #${newUser.id}: ${newUser.name} (${newUser.email}, role=${newUser.role})`,
    );
    return newUser;
  }
}
