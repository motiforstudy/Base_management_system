import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { encodePassword } from 'src/utils/bcrypt';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {

  constructor(
  @InjectModel(User)
    private userModel: typeof User
  ) {}

  async create(createUserDto: CreateUserDto) {  
    const password = encodePassword(createUserDto.password);
    return this.userModel.create({...createUserDto, password: password});
  }

  findAll() {
    return this.userModel.findAll()
  }

  async findOne(id: number) {
  const userData : User | null =  await this.userModel.findOne<User>({
      where: { id} }
    );
    return userData
  }

  async findByName(name: string){
    const userData : User | null =  await this.userModel.findOne<User>({
      where: { name} }
    );
    return userData
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    // const hadUser = users.find(u => u.id === id);
    // if (!hadUser){
    //   throw new NotFoundException("user not found:")
    // }
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return this.userModel.destroy({ where: { id } });
  }
}
