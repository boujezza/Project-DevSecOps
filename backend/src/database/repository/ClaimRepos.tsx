import Claim, { ClaimModel } from '../model/Claim';
import { InternalError } from '../../core/ApiError';
import User, { UserModel } from '../model/User';
import { Types } from 'mongoose';
import { ApiOptions } from 'app-request.d';
import { PaginationModel } from 'mongoose-paginate-ts';
import APIFeatures from '../../helpers/apiFeatures';
import { PagingObj } from 'pagination';
import { BadRequestError } from '../../core/ApiError';
export default class ClaimRepo {
    public static async create( senderId:Types.ObjectId, email: string,fullname: string, text: string): Promise<Claim> {
            const now = new Date();
            const claim = await ClaimModel.create({ senderId, email, fullname, text, createdAt: now});
            console.log('after chat creation');
            return claim;
        
    } 
    public static async findAll(
      paging: PagingObj,
      query: object,
      apiOptions: ApiOptions,
    ): Promise<PaginationModel<Claim>> {
      const { deleted } = apiOptions;
      const findAllQuery = ClaimModel.find(
        deleted ? { deleted: { $ne: null } } : { deletedAt: null },
      );
    
      const features = new APIFeatures(findAllQuery, query)
        .filter()
        .sort()
        .limitFields()
        .search(['senderId','email']);
      const options = {
        query: features.query,
        limit: paging.limit ? paging.limit : null,
        page: paging.page ? paging.page : null,
      };
      return (await ClaimModel.paginate(options)) as PaginationModel<Claim>;
    }
    
    public static update(claim: Claim): Promise<Claim | null> {
      return ClaimModel.findByIdAndUpdate(claim._id, claim, { new: true })
      .lean()
      .exec();
    }
    public static async deleteClaim(claim: Claim): Promise<any> {
      return ClaimModel.findByIdAndUpdate(claim._id, {
        $set: { deletedAt: Date.now() },
      })
        .exec();
    }
    public static async findByObj(obj: object): Promise<Claim | null> {
      try {
          const claim = await ClaimModel.findOne(obj).lean<Claim>().exec();
          return claim;
      } catch (error) {
          console.error('Error finding claim:', error);
          throw new InternalError('Error finding claim');
      }
    }

    /*public static async updateInfo(claim: Claim): Promise<Claim | null> {
      try {
          claim.updatedAt = new Date();
          const updatedClaim = await ClaimModel.findOneAndUpdate(
              { _id: claim._id },
              { $set: { isTraited: claim.isTraited, updatedAt: claim.updatedAt } },
              { new: true }
          ).lean().exec();

          return updatedClaim;
      } catch (error) {
          console.error('Error updating claim:', error);
          throw new InternalError('Error updating claim');
      }
    }*/
    public static async updateInfo(claim: Claim): Promise<Claim | null> {
      try {
        claim.updatedAt = new Date();
        const updatedClaim = await ClaimModel.findOneAndUpdate(
          { _id: claim._id },
          { $set: { 
            isTraited: claim.isTraited,
            isArchived: claim.isArchived,  // Ajout de la mise à jour de isArchived
            updatedAt: claim.updatedAt 
          }},
          { new: true }
        ).lean().exec();
  
        return updatedClaim;
      } catch (error) {
        console.error('Error updating claim:', error);
        throw new InternalError('Error updating claim');
      }
    }
    /*public static async find(query: object): Promise<Claim[]> {
      try {
        const claims = await ClaimModel.find(query).lean<Claim[]>().exec();
        return claims;
      } catch (error) {
        throw new InternalError('Error finding claims');
      }
    }*/
}  
 