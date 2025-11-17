import ClaimRepo from '../database/repository/ClaimRepos';
import { DataRequest, ProtectedDataRequest, ProtectedRequest } from '../types/app-request.d';
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Types } from 'mongoose';
import UserRepo from '../database/repository/UserRepos';
import asyncHandler from '../helpers/asyncHandler';
import { AuthFailureError, BadRequestError } from '../core/ApiError';
import { SuccessMsgResponse, SuccessResponse} from '../core/ApiResponse';

export const createClaim = asyncHandler(async (req: ProtectedDataRequest, res)=> {
    const user = await UserRepo.findProfileById(req.user._id);
    if (!user) {
        throw new BadRequestError('User not registered');
    }
    console.log(user);
    const senderId = req.user._id; 
    console.log(user);
    const { email,fullname,text} = req.body;
    const message = await ClaimRepo.create( senderId, email, fullname, text);
    return new SuccessResponse('reclamation created successfully',message).send(res);
});


export const getAllClaims = asyncHandler(async(req: Request, res:Response) => {
    const { page, perPage, deleted } = req.query;
    
    const options = {
      page: parseInt(page as string, 10) || 1,
      limit: parseInt(perPage as string, 10) || 10,
    };
    const posts = await ClaimRepo.findAll(options, req.query, { 
      isPaging: true,
      deleted: deleted == 'true' ? true : false,
    });
    const { docs, ...meta} = posts;
    new SuccessResponse('All Reclamations returned successfully', { docs, meta }).send(res);
});
  

export const MarkAsTraited = asyncHandler(async (req: ProtectedRequest, res) => {
  const claim = await ClaimRepo.findByObj({ _id: new Types.ObjectId(req.params.id), deletedAt: null });
  if (!claim) {
      throw new BadRequestError('Notification not found');
  }
  claim.isTraited = true;
  const updatedClaim = await ClaimRepo.updateInfo(claim);

  return new SuccessResponse('Notification updated successfully', updatedClaim).send(res);
});

export const MarkAsArchived = asyncHandler(async (req: ProtectedRequest, res) => {
  const claim = await ClaimRepo.findByObj({ _id: new Types.ObjectId(req.params.id), deletedAt: null });
  if (!claim) {
      throw new BadRequestError('Notification not found');
  }
  claim.isArchived = true;
  const updatedClaim = await ClaimRepo.updateInfo(claim);

  return new SuccessResponse('Notification updated successfully', updatedClaim).send(res);
});


/*
export const deleteClaim = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
    const deleteClaim = await ClaimRepo.deleteClaim(req.claim);
    new SuccessResponse('this message is deleted successfully', deleteClaim).send(res);
  });*/


/*
export const getReclamation = asyncHandler(async (req, res) => {
    const { chatId} = req.params;
    try {
    const reclamations = await ReclamationRepo.find({ chatId });
    return new SuccessResponse('all reclamations are returned successfully',reclamations).send(res);
    } catch (error) {
    console.log(error);
    res.status(500).json(error);
    }
});*/  
