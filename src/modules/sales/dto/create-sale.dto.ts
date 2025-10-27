import { CreateSaleItemDto } from "./create-sale-item.dto";

export interface CreateSaleDto {
  customerName: string;
  items: CreateSaleItemDto[];
}
