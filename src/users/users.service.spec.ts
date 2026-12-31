import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from '../logger/logger.service.js';
import { UserRole } from './dto/create-user.dto.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService, LoggerService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all seeded users and find by id', () => {
    expect(service.findAll().length).toBe(3);
    expect(service.findById(1).name).toBe('Aarav Mehta');
  });

  it('should create a user and log via LoggerService', () => {
    const created = service.create({
      name: 'Meera Joshi',
      email: 'meera.joshi@example.com',
      role: UserRole.USER,
    });
    expect(created.id).toBe(4);
    expect(service.findAll().length).toBe(4);
  });
});
