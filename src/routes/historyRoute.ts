import { Router } from "express";
import { HistoryController } from "../controller/historyController";
import { AuthMiddleware } from '../middleware/authMidleware';

const router: Router = Router();
const controller = new HistoryController();

router.post('/history', AuthMiddleware, controller.insert);
router.get('/history/:id', AuthMiddleware, controller.findById);
router.get('/history', AuthMiddleware, controller.findAll);
router.put('/history/:id', AuthMiddleware, controller.update);
router.delete('/history/:id', AuthMiddleware, controller.delete);

export default router;