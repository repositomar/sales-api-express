
import { Router } from 'express';
import { SaleController } from '../controllers/sale.controller';

const router = Router();
const saleController = new SaleController();

router.get('/', saleController.getSales);
router.post('/', saleController.createSale);

export default router;