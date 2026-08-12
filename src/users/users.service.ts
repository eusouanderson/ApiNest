import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './interfaces/user.interface';

@Injectable()
export class UsersService {
  private readonly users: User[] = [];

  create(createUserDto: CreateUserDto): User {
    const existingUser = this.users.find(
      (user) => user.email.toLowerCase() === createUserDto.email.toLowerCase(),
    );

    if (existingUser) {
      throw new ConflictException('E-mail já cadastrado');
    }

    const newUser: User = {
      id: randomUUID(),
      name: createUserDto.name,
      email: createUserDto.email,
    };

    this.users.push(newUser);
    return newUser;
  }

  findAll(): User[] {
    return [...this.users];
  }

  findOne(id: string): User {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return user;
  }

  update(id: string, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);

    if (
      updateUserDto.email &&
      updateUserDto.email.toLowerCase() !== user.email.toLowerCase()
    ) {
      const emailTaken = this.users.some(
        (u) =>
          u.id !== id &&
          u.email.toLowerCase() === updateUserDto.email!.toLowerCase(),
      );

      if (emailTaken) {
        throw new ConflictException('E-mail já cadastrado');
      }

      user.email = updateUserDto.email;
    }

    if (updateUserDto.name) {
      user.name = updateUserDto.name;
    }

    return user;
  }

  remove(id: string): void {
    const index = this.users.findIndex((u) => u.id === id);

    if (index === -1) {
      throw new NotFoundException('Usuário não encontrado');
    }

    this.users.splice(index, 1);
  }
}
