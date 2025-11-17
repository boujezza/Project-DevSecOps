import express from 'express';
import role from '../../../helpers/role';
import authentication from '../../../auth/authentication';
//import authorization from '../../../auth/authorization';
import { RoleCode } from '../../../database/model/Role';
import { deleteUser, getAllUsers,blockUser,unblockUser,getUser ,getAllAgences} from '../../../controllers/userController';
import validator, { ValidationSource } from '../../../helpers/validator';
import schema from './schema';
import {
  
    getUserPosts,
    
  } from '../../../controllers/postController';
const router = express.Router();

router.get('/getAllAgences', getAllAgences);

export default router;
