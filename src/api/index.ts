import express from 'express';
import authController from './auth.controller';
import departmentController from '../departments/department.controller';
import employeeController from '../employees/employee.controller';
import requestController from '../requests/request.controller';
import accountController from '../accounts/account.controller';
import { authRequired, adminOnly } from '../_middleware/auth';

const router = express.Router();

// public
router.use('/', authController);

// protected
router.use('/profile', authRequired()); // (auth.controller handles /profile routes)

router.use('/requests', authRequired(), requestController);
router.use('/departments', authRequired(), adminOnly(), departmentController);
router.use('/employees', authRequired(), adminOnly(), employeeController);
router.use('/accounts', authRequired(), adminOnly(), accountController);

export default router;

