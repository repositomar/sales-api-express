import { Request, Response, NextFunction } from 'express';
import { SaleService } from '../services/sale.service';

export class SaleController {
  private saleService: SaleService;

  constructor() {
    this.saleService = new SaleService();
  }

  /**
   * Get all sales
   * @route GET /api/sales
   */
  getSales = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sales = await this.saleService.getSales();

      res.status(200).json({
        success: true,
        message: 'Sales retrieved successfully',
        count: sales.length,
        data: sales,
      });
    } catch (error) {
      next(error);
    }
  };

  createSale = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sale = await this.saleService.createSale(req.body);

      res.status(201).json({
        success: true,
        message: 'Sale created successfully',
        data: sale,
      });
    } catch (error) {
      next(error);
    }
  };
}