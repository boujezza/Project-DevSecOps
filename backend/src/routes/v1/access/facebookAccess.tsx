import express, { Request, Response } from 'express';
import  passport  from '../../../middlewares/facebook0Auth'; // Assurez-vous d'importer le fichier de configuration Passport

import { corsUrl } from '../../../config';

const router = express.Router();

// Route for initiating Facebook OAuth
router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));

// Route for handling callback from Facebook
router.get('/auth/facebook/callback', passport.authenticate('facebook', { failureRedirect: `${corsUrl}/api/v1/login` }),
  (req: Request, res: Response) => {
    /*const { accessToken, refreshToken } = req.authInfo as { accessToken: string, refreshToken: string };
    res.json({
      status: 'success',
      message: 'Logged in successfully',
      accessToken,
      refreshToken
    });*/
    res.redirect(`${corsUrl}`);
  }
);

export default router;
