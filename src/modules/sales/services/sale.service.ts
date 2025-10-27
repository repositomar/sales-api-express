import { Repository } from 'typeorm';
import { AppDataSource } from '../../../config/data-source';
import { Sale } from '../entities/sale.entity';
import { CreateSaleDto } from '../dto';
import { Item } from '../../items/entities/item.entity';
import { SaleItem } from '../entities';

export class SaleService {
  private saleRepository: Repository<Sale>;
  private itemRepository: Repository<Item>;

  constructor() {
    this.saleRepository = AppDataSource.getRepository(Sale);
    this.itemRepository = AppDataSource.getRepository(Item);
  }

  async getSales(): Promise<Sale[]> {
    const sales = await this.saleRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });

    return sales;
  }

  async createSale(data: CreateSaleDto): Promise<Sale> {
    console.log(10, data);
    const sale = new Sale();
    sale.customerName = data.customerName;
    sale.items = [];
    let totalAmount = 0;

    const products = await Promise.all(
      data.items.map((i) =>
        this.itemRepository.findOne({ where: { item_id: i.itemId } })
      )
    );

    for (let i = 0; i < data.items.length; i++) {
      const saleItemDto = data.items[i];
      const product = products[i]!;

      if (!saleItemDto) continue;

      const saleItem = new SaleItem();
      saleItem.item = product;
      saleItem.quantity = saleItemDto.quantity;
      saleItem.price = product.price;

      product.stock -= saleItemDto.quantity;
      await this.itemRepository.save(product);

      totalAmount += saleItem.quantity * Number(product.price);
      sale.items.push(saleItem);
    }

    sale.total = totalAmount;

    return this.saleRepository.save(sale);
  }
}