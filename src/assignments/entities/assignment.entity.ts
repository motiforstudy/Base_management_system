import { Table, Column, Model } from 'sequelize-typescript';

@Table
export class Assignment extends Model {
  @Column
  userId: number;

  @Column
  shiftId: number;
};