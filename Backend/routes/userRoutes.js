import express from 'express'
import userController from '../controllers/userController.js';
import auth from '../middlewares/auth.js'
const { createUser } = userController;
const { loginUser } = userController;
const { refreshToken } = userController;
const { fetchUserDetails } = userController;
import { getMe } from "../controllers/userController.js";
import { logoutUser } from "../controllers/userController.js";
const router = express.Router();

//router.get("/fetchUserDetails",auth,fetchUserDetails);
router.get("/me",auth, getMe);
router.post("/register",createUser);
router.post("/refresh",refreshToken);
router.post("/login",loginUser);
router.post("/logout", logoutUser);
export default router;