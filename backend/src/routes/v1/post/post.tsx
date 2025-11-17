import authentication from '../../../auth/authentication';
import express from 'express';
import {uploadMiddleware} from '../../../middlewares/multer';
import validator, { ValidationSource } from '../../../helpers/validator';
import schema from './schema';

import {
  createPost,
  deletePost,
  getAllPosts,
  getPost,
  updatePost,
  getUserPosts,
  searchPosts,
  //likePost,
  //unlikePost,
} from '../../../controllers/postController';
import {
  getDashboardStats,
 
} from '../../../controllers/statsController';
import { checkPost } from '../../../middlewares/post';
import { sendVerificationCode } from '../../../controllers/mailController';
import { verifyCode } from '../../../controllers/mailController';

const router = express.Router();
router.get('/all', getAllPosts);
router.get('/all/search/:category/:query', searchPosts);
router.post('/sendVerifCode', sendVerificationCode);
router.post('/verifyCode', verifyCode);

router.get('/:id', validator(schema.postID, ValidationSource.PARAM), checkPost, getPost);
router.get('/:id', validator(schema.postID, ValidationSource.PARAM), checkPost, getUserPosts);

router.use('/', authentication);

router.post('/'/*,uploadMiddleware,*//*, validator(schema.createPost),*/,createPost);
router.patch(
  '/:id',
  validator(schema.postID, ValidationSource.PARAM),
  //validator(schema.updatePost),
  checkPost,
  //uploadMiddleware,
  updatePost,
);
router.delete('/:id', validator(schema.postID, ValidationSource.PARAM),checkPost, deletePost);
router.get('/dashboard/stats', getDashboardStats);

export default router;
