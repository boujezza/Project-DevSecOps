import authentication from '../../../auth/authentication';
import express from 'express';
import { checkChat } from '../../../middlewares/chat';
//import validator, { ValidationSource } from '../../../helpers/validator';
//import schema from './schema';
import {
    createChat,
    findUserChats,
    findChat,
    archiveChat
} from '../../../controllers/chatController';


const router = express.Router();

router.use('/', authentication);

router.post('/', createChat); 
router.get('/userChat', findUserChats);
router.get('/find/:firstId/:secondId', findChat);
router.patch('/:id', /*validator(schema.postID, ValidationSource.PARAM),*/checkChat, archiveChat);
export default router;
