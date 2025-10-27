import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sale } from './sale.entity';
import { Item } from '../../items/entities/item.entity';

@Entity()
export class SaleItem {
  @PrimaryGeneratedColumn('uuid')
  sale_item_id!: string;

  @Column()
  quantity!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: number;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt!: Date;

  @ManyToOne(() => Sale, (sale) => sale.items)
  @JoinColumn({ name: 'sale_id' })
  sale!: Sale;

  @ManyToOne(() => Item, (item) => item.saleItems)
  @JoinColumn({ name: 'item_id' })
  item!: Item;
}
