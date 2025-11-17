import mongoose, { Schema, model, Document } from 'mongoose';
import Post from './Post';
import { mongoosePagination, Pagination } from 'mongoose-paginate-ts';

export const DOCUMENT_NAME = 'Claim';
export const COLLECTION_NAME = 'Claims';

export default interface Claim extends Document {
    senderId: Schema.Types.ObjectId,
    email:string,
    fullname:string,
    text: string,
    isTraited: boolean,
    isArchived: boolean,
    createdAt: Date;
    deletedAt: Date;
    updatedAt: Date;
}

const schema = new Schema(
    {
        senderId:  { type: Schema.Types.ObjectId,
            ref: "User"
          },
        fullname: { type: Schema.Types.String},
        email: { type: Schema.Types.String},
        text: { type: Schema.Types.String},
        isTraited: {
          type: Schema.Types.Boolean, 
          default: false, 
        },
        isArchived: {
          type: Schema.Types.Boolean, 
          default: false, 
        },
        createdAt: {
          type: Schema.Types.Date,
          required: true,
        },
        deletedAt: {
          type: Date,
          select: true,
        },
    },
  
);
schema.plugin(mongoosePagination);
export const ClaimModel = model<Claim, Pagination<Claim>>(DOCUMENT_NAME, schema, COLLECTION_NAME);
//export const UserModel = model<User, Pagination<User>>(DOCUMENT_NAME, schema, COLLECTION_NAME);