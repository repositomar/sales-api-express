import { NextFunction, Request, Response } from "express";
import { ItemService } from "../services/item.service";

export class ItemController {
  private itemService: ItemService;

  constructor() {
    this.itemService = new ItemService();
  }

  createItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const item = await this.itemService.createItem(req.body);

      res.status(201).json({
        success: true,
        message: 'Item created successfully',
        data: item,
      });
    } catch (error) {
      next(error);
    }
  };

  getItems = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const items = await this.itemService.getItems();

      res.status(200).json({
        success: true,
        message: 'Items retrieved successfully',
        data: items,
      });
    } catch (error) {
      next(error);
    }
  };

}
