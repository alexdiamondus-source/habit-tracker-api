import {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
  NonAttribute
} from 'sequelize';

import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table
} from 'sequelize-typescript';

import { Habit } from '../habits/habit.model';

@Table({
  tableName: 'check_ins',
  underscored: true,
  indexes: [
    { fields: ['habit_id'] },
    // Enforces the assignment rule: one check-in per habit per calendar day.
    { unique: true, fields: ['habit_id', 'date'] },
  ],
})

export class CheckIn extends Model<InferAttributes<CheckIn>, InferCreationAttributes<CheckIn>> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @ForeignKey(() => Habit)
  @Column({ type: DataType.INTEGER, allowNull: false, field: 'habit_id' })
  declare habitId: number;

  @Column({ type: DataType.DATEONLY, allowNull: false })
  declare date: string;

  @Column({ type: DataType.STRING(500), allowNull: true })
  declare note: string | null;

  @Column({ type: DataType.DATE, allowNull: false, field: 'created_at' })
  declare createdAt: CreationOptional<Date>;

  @Column({ type: DataType.DATE, allowNull: false, field: 'updated_at' })
  declare updatedAt: CreationOptional<Date>;

  @BelongsTo(() => Habit)
  declare habit?: NonAttribute<Habit>;
}
