import authentication from '../../../auth/authentication';
import express from 'express';
//import validator, { ValidationSource } from '../../../helpers/validator';
//import schema from './schema';
import {
    createClaim,
    getAllClaims,
    MarkAsArchived,
    MarkAsTraited
  
} from '../../../controllers/claimController';

const router = express.Router();

router.use('/', authentication);
router.post("/createClaim", createClaim);
router.get("/getClaim", getAllClaims); 
router.patch('/Traited/:id', MarkAsTraited);
router.patch('/Archived/:id', MarkAsArchived);
//router.delete('/:id', /*validator(schema.postID, ValidationSource.PARAM),*//*checkClaim,*/ deleteClaim);

export default router;
