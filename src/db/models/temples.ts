import { Table, Column, Model, DataType} from 'sequelize-typescript';

@Table({
  tableName: 'temples',
  timestamps: true,
  underscored: true
})
export class Temple extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true
  })
  declare temple_id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  name!: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  code!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  address?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  city?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  state?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  country?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  logo?: string;

  @Column({
    type: DataType.ENUM('active', 'inactive'),
    allowNull: false,
    defaultValue: 'active'
  })
  status!: 'active' | 'inactive';

  @Column({ type: DataType.UUID, allowNull: true })
  created_by?: string;

  @Column({ type: DataType.UUID, allowNull: true })
  updated_by?: string;
}
