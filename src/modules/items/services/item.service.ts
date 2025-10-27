import { Repository } from "typeorm";
import { Item } from "../entities/item.entity";
import { CreateItemDTO } from "../dto/create-item.dto";
import { AppDataSource } from "../../../config/data-source";

export class ItemService {
  private itemRepository: Repository<Item>;

  constructor() {
    this.itemRepository = AppDataSource.getRepository(Item);
  }
  
  async createItem(data: CreateItemDTO): Promise<Item> {
    const item = this.itemRepository.create(data);
    return this.itemRepository.save(item);
  }

  async getItems(): Promise<Item[]> {  
    return this.itemRepository.find();
  }
}