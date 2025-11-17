/*import express from 'express';
import { Post } from './models'; // Assurez-vous que le chemin vers votre modèle Post est correct

const app = express();

// Endpoint pour récupérer les statistiques
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const userCount = await User.countDocuments(); // Assurez-vous que votre modèle User est importé
    const postCount = await Post.countDocuments();
    const postForRentCount = await Post.countDocuments({ action: 'rent' });
    const postForSellCount = await Post.countDocuments({ action: 'sell' });
    const realEstateCount = await Post.countDocuments({ category: 'realEstate' });
    const vehicleCount = await Post.countDocuments({ category: 'vehicle' });

    res.json({
      userCount,
      postCount,
      postForRentCount,
      postForSellCount,
      realEstateCount,
      vehicleCount,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});*/
/*
import { Request, Response } from 'express';
import PostRepo from '../database/repository/PostRepos';
import UserRepo from "../database/repository/UserRepos";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Définir les objets par défaut pour la pagination et les options d'API
    const paging = { limit: 10, page: 1 }; // Ajustez les valeurs par défaut si nécessaire
    const apiOptions = { deleted: false }; // Ajustez selon vos besoins

    // Récupérer le nombre de posts
    const postCount = await PostRepo.findAll(paging, {}, apiOptions);
    const postForRentCount = await PostRepo.findAll(paging, { action: 'rent' }, apiOptions);
    const postForSellCount = await PostRepo.findAll(paging, { action: 'sell' }, apiOptions);
    const realEstateCount = await PostRepo.findAll(paging, { category: 'realEstate' }, apiOptions);
    const vehicleCount = await PostRepo.findAll(paging, { category: 'vehicle' }, apiOptions);

    // Récupérer le nombre d'utilisateurs
    const userStats = await UserRepo.findAll(paging, {}, apiOptions);
    const userCount = userStats.totalDocs; // Ajustez selon la structure retournée par paginate()

    res.json({
      userCount,
      postCount: postCount.totalDocs,
      postForRentCount: postForRentCount.totalDocs,
      postForSellCount: postForSellCount.totalDocs,
      realEstateCount: realEstateCount.totalDocs,
      vehicleCount: vehicleCount.totalDocs,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};*/

import { Request, Response } from 'express';
import PostRepo from '../database/repository/PostRepos';
import UserRepo from "../database/repository/UserRepos";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Définir les objets par défaut pour la pagination et les options d'API
    const paging = { limit: 30, page: 1 }; // Ajustez les valeurs par défaut si nécessaire
    const apiOptions = { deleted: false }; // Ajustez selon vos besoins

    // Récupérer le nombre de posts
    const postCount = await PostRepo.findAll(paging, {}, apiOptions);
    const postForRentCount = await PostRepo.findAll(paging, { action: 'rent' }, apiOptions);
    const postForSellCount = await PostRepo.findAll(paging, { action: 'sell' }, apiOptions);
    const realEstateCount = await PostRepo.findAll(paging, { category: 'realEstate' }, apiOptions);
    const vehicleCount = await PostRepo.findAll(paging, { category: 'vehicle' }, apiOptions);
    // Récupérer le nombre de posts par catégorie de biens immobiliers
    const realEstateCounts = {
      apartment: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Apartment' }, apiOptions),
      villa: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Villa' }, apiOptions),
      house: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'House' }, apiOptions),
      office: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Office' }, apiOptions),
      building: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Building' }, apiOptions),
      townhouse: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Townhouse' }, apiOptions),
      shop: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Shop' }, apiOptions),
      garage: await PostRepo.findAll(paging, { category: 'realEstate', subCategory: 'Garage' }, apiOptions),
    };

    // Récupérer le nombre de posts par catégorie de véhicules
    const vehicleCounts = {
      motos: await PostRepo.findAll(paging, { category: 'vehicle', subCategory: 'Motos' }, apiOptions),
      cars: await PostRepo.findAll(paging, { category: 'vehicle', subCategory: 'Cars' }, apiOptions),
      truck: await PostRepo.findAll(paging, { category: 'vehicle', subCategory: 'Truck' }, apiOptions),
      other: await PostRepo.findAll(paging, { category: 'vehicle', subCategory: 'Other' }, apiOptions),
    };

    // Récupérer le nombre d'utilisateurs
    const userStats = await UserRepo.findAll(paging, {}, apiOptions);
    const userCount = userStats.totalDocs; // Ajustez selon la structure retournée par paginate()

    res.json({
      userCount,
      postCount: postCount.totalDocs,
      postForRentCount: postForRentCount.totalDocs,
      postForSellCount: postForSellCount.totalDocs,
      realEstateCount: realEstateCount.totalDocs,
      vehicleCount: vehicleCount.totalDocs,
      realEstateCounts: {
        apartment: realEstateCounts.apartment.totalDocs,
        villa: realEstateCounts.villa.totalDocs,
        house: realEstateCounts.house.totalDocs,
        office: realEstateCounts.office.totalDocs,
        building: realEstateCounts.building.totalDocs,
        townhouse: realEstateCounts.townhouse.totalDocs,
        shop: realEstateCounts.shop.totalDocs,
        garage: realEstateCounts.garage.totalDocs,
      },
      vehicleCounts: {
        motos: vehicleCounts.motos.totalDocs,
        cars: vehicleCounts.cars.totalDocs,
        truck: vehicleCounts.truck.totalDocs,
        other: vehicleCounts.other.totalDocs,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};