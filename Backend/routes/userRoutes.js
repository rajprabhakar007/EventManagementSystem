import express from 'express'
import auth from '../middlewares/auth.js'
import {
  createUser,
  loginUser,
  refreshToken,
  getMe,
  logoutUser
} from '../controllers/userController.js';
const router = express.Router();

//router.get("/fetchUserDetails",auth,fetchUserDetails);
router.get("/me",auth, getMe);
router.post("/register",createUser);
router.post("/refresh",refreshToken);
router.post("/login",loginUser);
router.post("/logout", logoutUser);
export default router;