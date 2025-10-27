import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { SaleItem } from "../../sales/entities/sale-item.entity";

@Entity()
export class Item {
  @PrimaryGeneratedColumn('uuid')
  item_id!: string;

  @Column()
  name!: string;

  @Column()
  description!: string;

  @Column()
  brand!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: number;

  @Column({ default: 0 })
  stock!: number;

  @Column({ name: 'is_active', default: true })
  isActive!: boolean;

  @Column({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt!: Date;

  @Column({
    name: 'updated_at',
    type: 'timestamp',
    nullable: true,
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt!: Date;

  @OneToMany(() => SaleItem, (saleItem) => saleItem.item)
  saleItems!: SaleItem[];
}
