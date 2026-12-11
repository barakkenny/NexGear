import express from 'express';
import register from '../controller/auth/register.js';
import login from '../controller/auth/register.js';
import validation from "../middlewares/authMiddleware.js";
import { registerSchemaValidation, loginSchema } from "../validations/authValidation.js";

const router = express.Router();
 
router.post('/register', validation(registerSchemaValidation), register);
router.post('/login', validation(loginSchema), login);

export default router;
