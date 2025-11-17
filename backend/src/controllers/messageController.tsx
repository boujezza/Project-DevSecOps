import MessageRepo from '../database/repository/MessageRepos';
import { DataRequest, ProtectedDataRequest, ProtectedRequest } from '../types/app-request.d';
import { Request, Response } from 'express';
//import mongoose from 'mongoose';
import ChatRepo from '../database/repository/ChatRepos';
import UserRepo from '../database/repository/UserRepos';
import PostRepo from '../database/repository/PostRepos';
import asyncHandler from '../helpers/asyncHandler';
import { AuthFailureError, BadRequestError } from '../core/ApiError';
import { SuccessMsgResponse, SuccessResponse} from '../core/ApiResponse';
import NotificationRepo from '../database/repository/NotificationRepos';
//import { Types } from 'mongoose';
import mongoose, { Types } from 'mongoose';
//import pusher from '../config/pusherConfig';

/*export const createMessage = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
    const user = await UserRepo.findProfileById(req.user._id);
    if (!user) {
        throw new BadRequestError('User not registered');
    }

    const senderId = new mongoose.Types.ObjectId(req.user._id);
    const { chatId, text } = req.body;

    // Create the message
    const message = await MessageRepo.create(chatId, senderId, text);

    // Create the notification
    const chat = await ChatRepo.findById(chatId);
    const targetId = chat?.members.find(id => id.toString() !== senderId.toString());
    if (targetId) {
        const notificationMessage = `${user.firstname} sent you a message!`;
        const notification = await NotificationRepo.create(targetId, notificationMessage, 'NEW_MESSAGE');
        // Send the notification via WebSocket
        // WebSocket logic to send notification
        // sendNotificationToClient(targetId, notification);
    }

    return new SuccessResponse('Message created successfully', message).send(res);
});*/

/*export const createMessage = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
    const user = await UserRepo.findProfileById(req.user._id);
    if (!user) {
        throw new BadRequestError('User not registered');
    }
    
    const senderId = req.user._id; 
    //const senderId = new mongoose.Types.ObjectId(req.user._id);
    const { chatId, text } = req.body;
    
    // Création du message
    const message = await MessageRepo.create(chatId, senderId, text);
    const chat = await ChatRepo.findById(chatId);
    if (!chat) {
        throw new BadRequestError('Chat not found');
    }
    const targetId = chat.members.find(id => id.toString() !== senderId.toString())as Types.ObjectId;

if (targetId) {
    const notificationMessage = `${user.firstname} sent you a message!`;
    
    try {
        const notification = await NotificationRepo.create(
            targetId,  // Assert the type here, after checking it's not undefined
            notificationMessage,
            'NEW_MESSAGE'
        );
        return new SuccessResponse('Message created successfully', notification).send(res);
    } catch (error) {
        console.error('Error creating notification:', error);
        return new BadRequestError('Failed to create notification');
    }
} else {
    // Handle the case where no valid targetId is found
    return new BadRequestError('No valid target found for notification');
}*/
    //let targetId: Types.ObjectId;
    //const targetId = chat.members.find(id => id.toString() !== senderId.toString());
    /*const targetId = chat.members.find(id => id.toString() !== senderId.toString()) as Types.ObjectId;
    if (targetId) {
        const notificationMessage = `${user.firstname} sent you a message!`;
        const notification = await NotificationRepo.create(
            targetId,
            notificationMessage,
            'NEW_MESSAGE'
        );
        return new SuccessResponse('Message created successfully', notification).send(res);

        //Envoi de la notification via Pusher
        /*pusher.trigger('my-channel', 'my-event', {
            userId: targetId.toString(),
            message: notificationMessage,
        });*/
    //}
    //return new SuccessResponse('Message created successfully', notification).send(res);

   // return new SuccessResponse('Message created successfully', message).send(res);
//});


export const createMessage = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
    /*const user = await UserRepo.findProfileById(req.user._id);
    if (!user) {
        throw new BadRequestError('User not registered');
    }

    //const senderId = req.user._id;
    const senderId = req.user._id as Types.ObjectId;;
    const { chatId, text } = req.body;

    // Create the message
    const message = await MessageRepo.create(chatId, senderId, text);
    const chat = await ChatRepo.findById(chatId);
    if (!chat) {
        throw new BadRequestError('Chat not found');
    }

    const targetId = chat.members.find(id => id.toString() !== senderId.toString());

    if (targetId) {
        const notificationMessage = `${user.firstname} sent you a message!`;

        try {
            const notification = await NotificationRepo.create(
                targetId as mongoose.Types.ObjectId,  // Assert the type here, after checking it's not undefined
                notificationMessage,
                'NEW_MESSAGE'
            );
            return new SuccessResponse('Message created successfully', notification).send(res);
        } catch (error) {
            console.error('Error creating notification:', error);
            return new BadRequestError('Failed to create notification');
        }
    } else {
        // Handle the case where no valid targetId is found
        return new BadRequestError('No valid target found for notification');
    }*/
});



/*export const createMessage = asyncHandler(async (req: ProtectedDataRequest, res)=> {
    const user = await UserRepo.findProfileById(req.user._id);
    if (!user) {
        throw new BadRequestError('User not registered');
    }
    console.log(user);
    const senderId = req.user._id; 
    const { chatId, text} = req.body;
    const message = await MessageRepo.create(chatId, senderId, text);
    return new SuccessResponse('message created successfully',message).send(res);
});*/


export const getMessages = asyncHandler(async (req, res) => {
    const { chatId} = req.params;
    try {
    const messages = await MessageRepo.find({ chatId });
    return new SuccessResponse('all massages are returned successfully',messages).send(res);
    } catch (error) {
    console.log(error);
    res.status(500).json(error);
    }
});

export const deleteMessage = asyncHandler(async (req: ProtectedDataRequest, res: Response) => {
    const deleteMessage = await MessageRepo.deleteMessage(req.message);
    new SuccessResponse('this message is deleted successfully', deleteMessage).send(res);
  });

  