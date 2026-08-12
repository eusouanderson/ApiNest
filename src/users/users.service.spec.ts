import { describe, beforeEach, it, expect } from '@jest/globals';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a user', () => {
    const user = service.create({
      name: 'Anderson',
      email: 'anderson@example.com',
    });

    expect(user).toHaveProperty('id');
    expect(user.name).toBe('Anderson');
    expect(user.email).toBe('anderson@example.com');
  });

  it('should throw ConflictException on duplicate email', () => {
    service.create({ name: 'User 1', email: 'duplicate@example.com' });

    expect(() =>
      service.create({ name: 'User 2', email: 'DUPLICATE@example.com' }),
    ).toThrow(ConflictException);
  });

  it('should find all users', () => {
    service.create({ name: 'User 1', email: 'user1@example.com' });
    service.create({ name: 'User 2', email: 'user2@example.com' });

    const users = service.findAll();
    expect(users).toHaveLength(2);
  });

  it('should find one user by id', () => {
    const created = service.create({
      name: 'User 1',
      email: 'user1@example.com',
    });

    const found = service.findOne(created.id);
    expect(found).toEqual(created);
  });

  it('should throw NotFoundException if user not found', () => {
    expect(() => service.findOne('invalid-id')).toThrow(NotFoundException);
  });

  it('should update a user name and email', () => {
    const created = service.create({
      name: 'User 1',
      email: 'user1@example.com',
    });

    const updated = service.update(created.id, {
      name: 'User 1 Updated',
      email: 'user1updated@example.com',
    });

    expect(updated.name).toBe('User 1 Updated');
    expect(updated.email).toBe('user1updated@example.com');
  });

  it('should throw ConflictException when updating email to an existing email', () => {
    const user1 = service.create({
      name: 'User 1',
      email: 'user1@example.com',
    });

    service.create({
      name: 'User 2',
      email: 'user2@example.com',
    });

    expect(() =>
      service.update(user1.id, { email: 'user2@example.com' }),
    ).toThrow(ConflictException);
  });

  it('should throw NotFoundException when updating non-existing user', () => {
    expect(() => service.update('invalid-id', { name: 'New Name' })).toThrow(
      NotFoundException,
    );
  });

  it('should remove a user', () => {
    const created = service.create({
      name: 'User 1',
      email: 'user1@example.com',
    });

    service.remove(created.id);
    expect(() => service.findOne(created.id)).toThrow(NotFoundException);
  });

  it('should throw NotFoundException when deleting non-existing user', () => {
    expect(() => service.remove('invalid-id')).toThrow(NotFoundException);
  });
});
