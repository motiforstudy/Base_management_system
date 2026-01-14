import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ShiftsModule } from './shifts/shifts.module';
import { AssignmentsModule } from './assignments/assignments.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Shift } from './shifts/entities/shift.entity';
import { Assignment } from './assignments/entities/assignment.entity';
import { SequelizeModule } from '@nestjs/sequelize';


@Module({
  imports: [
    UsersModule,
    AuthModule,
    ShiftsModule,
    AssignmentsModule,
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'myuser',
      password: 'mypass',
      database: 'mydb',
      models: [User, Shift, Assignment],
      synchronize: true,})
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
