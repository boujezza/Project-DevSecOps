import { DataRequest, ProtectedDataRequest, ProtectedRequest } from '../types/app-request.d';
import { Request, Response } from 'express';
import mongoose from 'mongoose';
import _ from 'lodash';
import { Types } from 'mongoose';
//import  StatusEnum from  '../database/model/Post';
import { BadRequestError } from '../core/ApiError';
import { SuccessResponse ,InternalErrorResponse} from '../core/ApiResponse';
import PostRepos from '../database/repository/PostRepos';
import asyncHandler from '../helpers/asyncHandler';
import { request } from 'http';
import UserRepo from '../database/repository/UserRepos';
//import UserRepo from 'src/database/repository/UserRepos';
import PostRepo from '../database/repository/PostRepos';
import { PostModel } from '../database/model/Post';

export const createPost = asyncHandler(async (req: ProtectedRequest, res: Response) => {
  
  const createdPost = await PostRepos.create(req.body, new Types.ObjectId(req.user._id));
  new SuccessResponse(
    'Post is Created successfully',
    _.pick(createdPost, ['_id', 'createdAt', 'author']),
  ).send(res);
});
/*export const createPost = asyncHandler(async (req: ProtectedRequest, res: Response) => {

  if (!req.file) {
    throw new BadRequestError('No image files provided');
  }

  // Utilisez une vérification de type pour req.files
  if (!Array.isArray(req.file)) {
    throw new BadRequestError('Invalid image files provided');
  }
  const images = req.file.map(file => file.path);

  let status;
  if (req.body.action === 'rent') {
    status = StatusEnum.UnRent;
  } else if (req.body.action === 'sell') {
    status = StatusEnum.Sell;
  }

  const postData = {
    ...req.body,
    images: req.file.path,/*images,*/ // Utilisez le chemin de l'image à partir de req.file
    //status
 /*};
  const imagePath = req.file.path;
  const createdPost = await PostRepos.create(postData , new Types.ObjectId(req.user._id));
  new SuccessResponse(
    'Post is Created successfully',
    _.pick(createdPost, ['_id', 'createdAt', 'author','status']),
  ).send(res);
});*/
export enum StatusEnum {
  UnRent = 'UnRent',
  Rented = 'Rented',
  Bought = 'Bought',
  Sell = 'Sell',
}

/*export const createPost = asyncHandler(async (req: ProtectedRequest, res: Response) => {
  if (!req.files || !Array.isArray(req.files)) {
    throw new BadRequestError('No image files provided');
  }

  const images = req.files.map(file => file.path);

  let status;
  if (req.body.action === 'rent') {
    status = StatusEnum.UnRent;
  } else if (req.body.action === 'sell') {
    status = StatusEnum.Sell;
  }

  const post = {
    ...req.body,
    images: images,
    status,
    author: req.user._id
  };

  const createdPost = await PostRepos.create(post);
  new SuccessResponse(
    'Post is created successfully',
    _.pick(createdPost, ['_id', 'author', 'status']),
  ).send(res);
});*/


export const getPost = asyncHandler(async (req: DataRequest, res: Response) => {
  const post = req.post;
  const postInfo = _.omit(post, ['_id', 'createdAt', 'author']);

  return new SuccessResponse('Success', postInfo).send(res);
});  
  


export const getAllPosts = asyncHandler(async(req: Request, res:Response) => {
  const { page, perPage, deleted } = req.query;
  
  const options = {
    page: parseInt(page as string, 10) || 1,
    limit: parseInt(perPage as string, 10) || 10,
  };
  const posts = await PostRepos.findAll(options, req.query, { 
    isPaging: true,
    deleted: deleted == 'true' ? true : false,
  });
  const { docs, ...meta} = posts;
  new SuccessResponse('All Posts returned successfully', { docs, meta }).send(res);
});

export const updatePost = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
  const post = req.post;
  //if (req.body.Image) req.post.images = req.body.Image;
  if (req.body.action) req.post.action = req.body.action;
  if (req.body.rentDuration) req.post.rentDuration = req.body.rentDuration;
  //if (req.body.Address) req.post.Address = req.body.Address;
  if (req.body.phone) req.post.phone = req.body.phone;
  if (req.body.description) req.post.description = req.body.decription;
  if (req.body.description) req.post.description = req.body.description;
  if (req.body.SalePrice) req.post.SalePrice = req.body.SalePrice;
  if (req.body.RentPrice) req.post.RentPrice = req.body.RentPrice;
  if (req.body.Space) req.post.Space = req.body.Space;
  if (req.body.availableDateforRent) req.post.availableDateforRent = req.body.availableDateforRent;
  if (req.body.savailabledDate) req.post.availableDate = req.body.availabledDate;
  if (req.body.Color) req.post.Color = req.body.Color;
  if (req.body.Condition) req.post.Condition = req.body.Condition;
  if (req.body.Transmission) req.post.Transmission = req.body.Transmission;
  if (req.body.displacementMoto) req.post.displacementMoto = req.body.displacementMoto;
  if (req.body.Mileage) req.post.Mileage = req.body.Mileage;
  if (req.body.Vehicledisplacement) req.post.Vehicledisplacement = req.body.Vehicledisplacement;
  //if (req.body.Furniture) req.post.Furniture = req.body.Furiture;
  //if (req.body.Piece) req.post.Piece = req.body.Piece;
  //if (req.body.Tag) req.post.Tag = req.body.Tag;
  if (req.body.Model) req.post.Model = req.body.Model;
  if (req.body.Nbfloor) req.post.Nbfloor = req.body.Nbfloor;
  if (req.body.floorNum) req.post.floorNum = req.body.floorNum;
  if (req.body.FiscalPower) req.post.FiscalPower = req.body.FiscalPower;
  if (req.body.BodyType) req.post.BodyType = req.body.BodyType;
  if (req.body.Fuel) req.post.Fuel = req.body.Fuel;
  if (req.body.Brand) req.post.Brand = req.body.Brand;
  if (req.body.TruckType) req.post.TruckType = req.body.TruckType;
  if (req.body.BuildingType) req.post.BuildingType = req.body.BuildingType;  
  if (req.body.Year) req.post.Year = req.body.Year;
  if (req.body.BusinessType) req.post.BusinessType = req.body.BusinessType;
  if (req.body.officeCapacity) req.post.officeCapacity = req.body.officeCapacity;
  if (req.body.ConstructionYear) req.post.ConstructionYear = req.body.ConstructionYear;
  if (req.body.PetsAllowed) req.post.PetsAllowed = req.body.PetsAllowed;
  if (req.body.isApproved) req.post.isApproved = req.body.isApproved;
  if (req.body.is_archived) req.post.isApproved = req.body.isApproved;
  if (req.body.state) req.post.isApproved = req.body.isApproved;

  if (req.body.Address) {
    post.Address = {
        ...post.Address,
        ...req.body.Address
    };
  }

  if (req.body.Tag) {
    post.Tag = {
        ...post.Tag,
        ...req.body.Tag
    };
  }

  if (req.body.Image) {
    post.Image = {
        ...post.Image,
        ...req.body.Image
    };
  }

  if (req.body.Furniture) {
    post.Furniture = req.body.Furniture.map((furniture: any) => ({
        type: furniture.type,
        NbFurniture: furniture.NbFurniture
    }));
  }

  if (req.body.Piece) {
    post.Piece = req.body.Piece.map((piece: any) => ({
        type: piece.type,
        NbPiece: piece.NbPiece
    }));
}

  const updatedPost = await PostRepos.update(req.post);

  return new SuccessResponse('this post is updated successfully', updatedPost).send(res);
});

export const deletePost = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
  const deletePost = await PostRepos.deletePost(req.post);
  console.log('postdeleted',deletePost)
  new SuccessResponse('this post is deleted successfully', deletePost).send(res);
});





export const getUserPosts = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
  const user = await UserRepo.findProfileById(req.user._id);
  if (!user) {
    throw new BadRequestError('User not registered');
  }
  const UserPosts = await PostRepos.findPostsByUserId(req.user._id);
  console.log('UserPosts', UserPosts);
  return new SuccessResponse('User posts fetched successfully', UserPosts).send(res);
});







//search controller
export const searchPosts = async (req: Request, res: Response) => {
  try {
    const { category } = req.params;
    const { query } = req.params; // Search term from query string

    console.log('Category:', category);
    console.log('Search term:', query);

    if (!category) {
      return res.status(400).json({ message: 'Category is required' });
    }

    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    // Create a regular expression for the search term (case-insensitive)
    const regexQuery = new RegExp(query, 'i');

    // Find posts that match the category and have the search term in the description or FullName
    const posts = await PostModel.find({
      category: category,
      $or: [
        { description: { $regex: regexQuery } },
        { subCategory: { $regex: regexQuery } },
        { action: { $regex: regexQuery } },
        // Add other fields if necessary
      ],
    });

    if (posts.length === 0) {
      return res.status(404).json({ message: 'No posts found matching the search criteria' });
    }

    return res.status(200).json(posts);
    
  } catch (error) {
    console.error('Error fetching posts:', error);
    return res.status(500).json({ message: 'An error occurred while fetching posts' });
  }
};