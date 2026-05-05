import { 
  CreationOptional, 
  InferAttributes, 
  InferCreationAttributes, 
  NonAttribute 
} from 'sequelize';

import { 
  Column, 
  DataType, 
  HasMany, 
  Model, 
  Table 
} from 'sequelize-typescript';

import { Habit } from '../habits/habit.model';

@Table({
  tableName: 'users',
  underscored: true,
  // Email is the login identifier, so it is unique both at the ORM and database-index level.
  indexes: [{ unique: true, fields: ['email'] }],
})

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @Column({ type: DataType.STRING(120), allowNull: false, unique: true })
  declare email: string;

  @Column({ type: DataType.STRING(80), allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING(120), allowNull: false, field: 'password_hash' })
  declare passwordHash: string;

  @Column({ type: DataType.DATE, allowNull: false, field: 'created_at' })
  declare createdAt: CreationOptional<Date>;

  @Column({ type: DataType.DATE, allowNull: false, field: 'updated_at' })
  declare updatedAt: CreationOptional<Date>;

  @HasMany(() => Habit)
  declare habits?: NonAttribute<Habit[]>;
}
