import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { SaleItem } from './sale-item.entity';

@Entity()
export class Sale {
  @PrimaryGeneratedColumn('uuid')
  sale_id!: string;

  @Column({ name: 'customer_name' })
  customerName!: string;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt!: Date;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  total!: number;

  @OneToMany(() => SaleItem, (saleItem) => saleItem.sale, { cascade: true })
  items!: SaleItem[];
}
