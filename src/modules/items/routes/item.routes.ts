import { Router } from "express";
import { ItemController } from '../controllers/item.controller';

const router = Router();
const itemController = new ItemController();

router.post('/', itemController.createItem);
router.get('/', itemController.getItems);

export default router;