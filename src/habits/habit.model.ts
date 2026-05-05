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
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';

import { CheckIn } from '../check-ins/check-in.model';
import { User } from '../users/user.model';

@Table({
  tableName: 'habits',
  underscored: true,
  indexes: [
    // Most queries are scoped by owner; indexes reflect that access pattern.
    { fields: ['user_id'] },
    { fields: ['archived_at'] },
    { fields: ['user_id', 'archived_at'] },
  ],
})

export class Habit extends Model<InferAttributes<Habit>, InferCreationAttributes<Habit>> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: CreationOptional<number>;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false, field: 'user_id' })
  declare userId: number;

  @Column({ type: DataType.STRING(120), allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING(500), allowNull: true })
  declare description: string | null;

  @Column({ type: DataType.DATE, allowNull: true, field: 'archived_at' })
  declare archivedAt: Date | null;

  @Column({ type: DataType.DATE, allowNull: false, field: 'created_at' })
  declare createdAt: CreationOptional<Date>;

  @Column({ type: DataType.DATE, allowNull: false, field: 'updated_at' })
  declare updatedAt: CreationOptional<Date>;

  @BelongsTo(() => User)
  declare user?: NonAttribute<User>;

  @HasMany(() => CheckIn)
  declare checkIns?: NonAttribute<CheckIn[]>;
}
