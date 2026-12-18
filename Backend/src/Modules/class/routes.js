import { verifyToken } from '../../auth/validateToken.js';
import { classController } from '../../Components/classComponent.js';
import { Router } from 'express';
import upload from '../../Storage/config/multer.js';
import { validateClass } from '../../validators/validateClass.js';

export const classRouter = Router();

classRouter.post('/', verifyToken, upload.single('image'), validateClass, classController.create);
classRouter.get('/', verifyToken, classController.getClasses);
classRouter.post('/join', verifyToken, classController.addStudent);
export default classRouter;
