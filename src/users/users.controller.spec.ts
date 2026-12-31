import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from '../logger/logger.service.js';
import { UserRole } from './dto/create-user.dto.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService, LoggerService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return users and create a user', () => {
    expect(controller.findAll().length).toBe(3);
    expect(controller.findById(1).id).toBe(1);
    const created = controller.create({
      name: 'Meera Joshi',
      email: 'meera.joshi@example.com',
      role: UserRole.USER,
    });
    expect(created.id).toBe(4);
  });
});
