import { model, Schema, Document,Model } from 'mongoose';
import { mongoosePagination, Pagination } from 'mongoose-paginate-ts';
import User from './User';


export const DOCUMENT_NAME = 'Post';
export const COLLECTION_NAME = 'posts';


export enum tunisianCities  {
  "Tunis", "Sfax", "Sousse", "Ettadhamen", "Kairouan", "Gabès", "Bizerte", 
  "Ariana", "Gafsa", "La Goulette", "Medenine", "Kasserine", "Sidi Bouzid", 
  "Tozeur", "Nabeul", "Mahdia", "Monastir", "Ben Arous", "Kebili", "Siliana", 
  "Jendouba", "Zaghouan", "Beja", "Manouba", "Tataouine"
};
 
 
 export const stepTitles = [
    "Category & Action",
    "Property Info",
    "Listing Details",
    "Media",
    "Final Details",
    "Summary",
  ];
export enum REproportyTypeEnum {
  Apartment = "Apartment",
  Villa = "Villa",
  House = "House",
  Office = "Office",
  Building = "Building",
  Townhouse = "Townhouse",
  Shop = "Shop",
  Garage = "Garage",
}

export enum VHproportyTypeEnum {
  Motos = "Motos",
  Cars = "Cars",
  Truck = "Truck",
  Other = "Other",
}

export enum ColorEnum {
  Blue = "Blue",
  White = "White",
  Black = "Black",
  Red = "Red",
  Green = "Green",
  Other = "Other"
}

export enum ConditionEnum {
  Nouveau= "Nouveau",
  WithMileage= "With Mileage",
  Unpaid= "Unpaid",
  RS= "RS",
  MissingPieces= "Missing pieces"
}

export enum TransmissionEnum {
  Automatic= "Automatic",
  Manual= "Manual",
  SemiAutomatic = "Semi-automatic"
}

type BrandModels = { [brand: string]: string[] };

export const brandsWithModels: BrandModels = {
  Toyota: ["Corolla", "Camry", "RAV4", "Highlander", "Prius", "Hilux"],
  Honda: ["Civic", "Accord", "CR-V", "Pilot", "Fit", "HR-V"],
  Ford: ["Fiesta", "Focus", "Mustang", "Explorer", "F-150", "Ranger"],
  Chevrolet: ["Silverado", "Malibu", "Equinox", "Tahoe", "Camaro", "Trailblazer"],
  Nissan: ["Altima", "Sentra", "Leaf", "Maxima", "Rogue", "Navara"],
  BMW: ["3 Series", "5 Series", "X5", "X3", "M3", "X6"],
  "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "GLC", "GLE", "A-Class"],
  Audi: ["A4", "A6", "Q5", "Q7", "TT", "Q3"],
  Volkswagen: ["Golf", "Passat", "Tiguan", "Jetta", "Beetle", "Polo"],
  Subaru: ["Outback", "Forester", "Impreza", "Legacy", "Crosstrek", "XV"],
  Peugeot: ["208", "308", "508", "2008", "3008", "5008"],
  Citroen: ["C3", "C4", "C5 Aircross", "Berlingo", "C3 Picasso"],
  Renault: ["Clio", "Megane", "Kadjar", "Talisman", "Duster", "Captur"],
  Fiat: ["500", "Panda", "Punto", "Tipo", "500X", "Doblo"],
  Hyundai: ["i10", "i20", "i30", "Tucson", "Santa Fe", "Elantra"],
  Kia: ["Picanto", "Rio", "Ceed", "Sportage", "Sorento", "Soul"],
  Dacia: ["Sandero", "Logan", "Duster", "Lodgy", "Stepway"],
  Skoda: ["Fabia", "Octavia", "Superb", "Kodiaq", "Karoq"],
};

export enum BodytypeEnum {
  Compacte= 'Compacte',
  Berline='Berline',
  Cabriolet='Cabriolet',
  X4 = '4X4',
  Monospace='Monospace',
  Utilitaire='Utilitaire',
  PickUp='PickUp',
  Van = 'Van',
  Tractor = 'Tractor',
  Flatbed = 'Flatbed',
  ElectricForklift = 'ElectricForklift',
  FrontLoader = 'FrontLoader',
  ConcreteMixer = 'ConcreteMixer',
  Crane = 'Crane',
  RoadRoller = 'RoadRoller',
  Other='Other',

}

export enum FuelEnum {
  Essence = 'Essence',
  Diesel = 'Diesel',
  Hybride = 'Hybride',
  Electric = 'Electric'
}

export enum TruckTypesEnum {
  Bus = 'Bus',
  Truck = 'Truck',
  SemiTrailerTruck = 'SemiTrailerTruck', 
}

export enum OtherTypeEnum {
  Forklift = 'Forklift',
  ConstructionMachine = 'ConstructionMachine',
  Trailer = 'Trailer',
  AgriculturalVehicle = 'AgriculturalVehicle',
}

export enum CityEnum {
  Tunisia = 'Tunisia',
  Monastir = 'Monastir',
  Mahdia = 'Mahdia',
}

export enum MotoEnum {
  Moped = 'Moped',
  Scooter = 'Scooter',
  Standard = 'Standard',
  Sportbike = 'Sportbike',
  Cruiser = 'Cruiser',
  Bicycle = 'Bicycle',
  Touring = 'Touring',
}

export enum PostState {
  Available = 'Available',
  Unavailable = 'Unavailable',
}

export enum BusinessTypeEnum {
  Retails = 'Retails',
  Restaurant = 'Restaurant',
  Officeservices = 'Officeservices',
  Other = 'Other',
}

export enum tagsEnum {
  Furnished= 'Furnished' ,
  Unfurnished='Unfurnished',
  New='New' , 
  Old='Old', 
  Ground='Ground',
  floor='floor' , 
  viewSea='viewSea', 
  
  AirConditioned= 'AirConditioned',
  S1='S1', 
  S2= 'S2', 
  S3= 'S3',
  Used= 'Used',  
  Diesel= 'Diesel', 
  Electric= 'Electric' , 
  Automatic= 'Automatic' , 
  Manual= 'Manual',
}

export enum BulidingTypeEnum {
  Residential = 'Residential',
  Commercial = 'Commercial',
  Mixed = 'Mixed',
  Other = 'Other',
}

export enum Amenity {
  Ascenceur = 'Ascenceur',
  Parking = 'Parking', 
  Security ='Security',
  swimmingPool = 'swimmingPool',
  Gym= 'Gym',
  Concierge = 'Concierge',
}



export type CategoryType = 'realEstate' | 'vehicle'| '';
export type ActionType = 'rent' | 'sell'| '';  
export type SubCategoryType = REproportyTypeEnum | VHproportyTypeEnum | ""; 
export default interface Post extends Document {
  category: CategoryType;
  action: ActionType;
  author: User;
  state: PostState;
  Address: object;
  subCategory: SubCategoryType;
  Space?: number;
  SalePrice?: number;
  RentPrice?: number;
  description: string;
  FullName: string;
  phone: string;
  availableDateforRent?: string;
  availableDate: string;
  rentDuration?: string;
  Image: object;
  isApproved: boolean;
  is_archived: boolean;
  Furniture?: object;
  Piece?: object;
  Nbfloor?: number;
  floorNum?: number;
  PetsAllowed?: boolean;
  garden?: boolean;
  swimmingPool?: boolean;
  ConstructionYear?: number;
  officeCapacity?: number;
  BusinessType?: BusinessTypeEnum;
  BuildingType?: BulidingTypeEnum;
  Mileage?: number;
  Color?: ColorEnum;
  Tag?:object;
  Condition?: ConditionEnum;
  Transmission?: TransmissionEnum;
  displacementMoto?: number;
  Vehicledisplacement?: number;
  Year?: number;
  Brand?: string;
  Model?: string;
  FiscalPower?: number;
  BodyType?: BodytypeEnum;
  Fuel?: FuelEnum;
  MotoSubType?: MotoEnum;
  TruckType?: TruckTypesEnum;
  OtherType?: OtherTypeEnum;
  createdAt?: Date;
  updatedAt?: Date;
}

  
const schema = new Schema({
  category: {
    type: Schema.Types.String,
    enum: ["realEstate", "vehicle"],
    // required: true
  },
  action: {
    type: Schema.Types.String,
    enum: ["rent", "sell"],
    // required: true
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  state: {
    type: Schema.Types.String,
    default: "Available",
  },
  Address: {
    city: { type: Schema.Types.String, enum: Object.values(tunisianCities) },
    street: { type: Schema.Types.String },
    postal_code: { type: Schema.Types.String },
  },
  subCategory: {
    type: Schema.Types.String,
    // required: true
  },
  Space: {
    type: Schema.Types.Number,

  },
  SalePrice: {
    type: Schema.Types.Number,
  },
  RentPrice: {
    type: Schema.Types.Number,
  },
  description: {
    type: Schema.Types.String,
    //required: true
  },
  FullName: {
    type: Schema.Types.String,
    // required: true
  },
  phone: {
    type: Schema.Types.String,
    // required: true
  },
  availableDateforRent: {
    type: Schema.Types.String,
    // required: true
  },

  availableDate: {
    type: Schema.Types.String,
  },
  rentDuration: {
    type: Schema.Types.String,
    // required: true
  },
  Image: {
    path: [{ type: Schema.Types.String }],
    primaryImage: { type: Schema.Types.String },
  },

  isApproved: {
    type: Schema.Types.Boolean,
    default: false,
  },
  is_archived: {
    type: Schema.Types.Boolean,
    default: false,
  },

  Furniture: [{
    type: { type: Schema.Types.String },
    NbFurniture: { type: Schema.Types.Number },
  }],
  Piece: [{
    type: { type: Schema.Types.String },
    NbPiece: { type: Schema.Types.Number },
  }],
  /*Furniture: {
    type: Map,
    of: Number,
    default: {},
  },
  Piece: {
    type: Map,
    of: Number,
    default: {},
  },*/
  Nbfloor: {
    type: Schema.Types.Number,
    // required: true
  },
  floorNum: {
    type: Schema.Types.Number,
    // required: true
  },
  PetsAllowed: {
    type: Schema.Types.Boolean,
    // required: true
  },
  garden: {
    type: Schema.Types.Boolean,
    // required: true
  },
  swimmingPool: {
    type: Schema.Types.Boolean,
    // required: true
  },
  ConstructionYear: {
    type: Schema.Types.Number,
    // required: true
  },
  officeCapacity: {
    type: Schema.Types.Number,
    // required: true
  },
  BusinessType: {
    type: Schema.Types.String,
    enum: Object.values(BusinessTypeEnum),
    // required: true
  },
  BuildingType: {
    type: Schema.Types.String,
    enum: Object.values(BulidingTypeEnum),
    // required: true
  },

  Mileage: {
    type: Schema.Types.Number,
  },
  Color: {
    type: Schema.Types.String,
    enum: Object.values(ColorEnum),
  },
  Condition: {
    type: Schema.Types.String,
    enum: Object.values(ConditionEnum),
  },
  Transmission: {
    type: Schema.Types.String,
    enum: Object.values(TransmissionEnum),
  },
  displacementMoto: {
    type: Schema.Types.Number,
  },
  Vehicledisplacement: {
    type: Schema.Types.Number,
  },
  Year: {
    type: Schema.Types.Number,
  },
  Brand: {
    type: Schema.Types.String,
  },
  Model: {
    type: Schema.Types.String,
  },
  FiscalPower: {
    type: Schema.Types.Number,
  },
  BodyType: {
    type: Schema.Types.String,
    enum: Object.values(BodytypeEnum),
  },
  Fuel: {
    type: Schema.Types.String,
    enum: Object.values(FuelEnum),
  },
  MotoSubType: {
    type: Schema.Types.String,
    enum: Object.values(MotoEnum),
  },
  TruckType: {
    type: Schema.Types.String,
    enum: Object.values(TruckTypesEnum),
  },
  OtherType: {
    type: Schema.Types.String,
    enum: Object.values(OtherTypeEnum),
  },
  /*Tags: {
      tagName: { type: Schema.Types.String, enum: Object.values(tagsEnum) },
    },*/
  Tag: {
    tagName: [{ type: Schema.Types.String }],
  },
  //tagName: { type: Schema.Types.String, enum: Object.values(tagsEnum) },

  /*
  deletedAt: {
    type: Schema.Types.Date,
    select: true,
  },*/
 },
  {
    timestamps: true, // This will automatically add `createdAt` and `updatedAt` fields
  }
);
  
  


schema.plugin(mongoosePagination);
export const PostModel = model<Post, Pagination<Post>>(DOCUMENT_NAME, schema,  COLLECTION_NAME);

