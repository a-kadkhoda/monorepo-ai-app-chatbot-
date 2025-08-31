import express, { type Request, type Response } from 'express';
import { chatController } from './controllers/chat.controller';

const router = express.Router();

router.post('/api/chat', chatController.sendMeesage);

export default router;
