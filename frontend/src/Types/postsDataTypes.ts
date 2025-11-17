import { Furniture, Piece } from "./FormTypes";
import {
  BusinessTypeEnum,
  BulidingTypeEnum,
  FurnitureTypeEnum,
  PiecesTypeEnum,
} from "../Types/FormTypes"

interface Address {
  city: string;
  street: string;
  postal_code: number;
}

export interface Images {
  path: string[];
  primaryImage: string;
}
export interface Post {
  _id: string;
  Image:Images;
  action: string;
  Address: Address;
  subCategory: string;
  FullName: string;
  SalePrice: number;
  RentPrice?: number;
  isFavorite: boolean;
  category: string;
  Brand?: string;
}



export interface REPostDetails {
  _id: string;
  category: string;
  action: string;
  state: string;
  Address: Address;
  subCategory: string;
  Space: number;
  SalePrice: number;
  RentPrice: number;
  description: string;
  FullName: string;
  phone: string;
  Image: Images;
  isFavorite: boolean;
  availableDate: string[];
  availableDateforRent: string;
  rentDuration: string;
  Furniture?: Furniture[];
  Piece?:Piece[];
  Nbfloor: number;
  floorNum: number;
  PetsAllowed: boolean;
  garden: boolean;
  swimmingPool: boolean;
  ConstructionYear: number;
  officeCapacity: number;
  BusinessType: string;
  BuildingType: string;
  isApproved?: boolean;
  is_archived?: boolean;
}



export interface VHPostDetails {
   _id: string;
  category: string;
  action: string;
  state: string;
  Address: Address;
  subCategory: string;
  TruckType:string;
  OtherType: string;
  MotoSubType: string;
  SalePrice: number;
  RentPrice: number;
  description: string;
  FullName: string;
  phone: string;
  isFavorite: boolean;
  Image: Images;
  availableDate: string[];
  availableDateforRent: string,
  rentDuration: string;
  Mileage: number
  Color: string
  Condition: string
  Transmission: string
  displacementMoto: number
  Vehicledisplacement: number
  Year: number
  Brand: string
  Model: string
  FiscalPower: number
  BodyType: string
  Fuel: string
}

export type PostDetails = REPostDetails | VHPostDetails;





