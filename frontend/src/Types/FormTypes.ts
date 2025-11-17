  
 export const tunisianCities = [
  "Tunis", "Sfax", "Sousse", "Ettadhamen", "Kairouan", "Gabès", "Bizerte", 
  "Ariana", "Gafsa", "La Goulette", "Medenine", "Kasserine", "Sidi Bouzid", 
  "Tozeur", "Nabeul", "Mahdia", "Monastir", "Ben Arous", "Kebili", "Siliana", 
  "Jendouba", "Zaghouan", "Beja", "Manouba", "Tataouine"
];
 
 
 export const stepTitles = [
    "Category & Acti",
    "Property Info",
    "Listing Details",
    "Media",
    "Final Details",
    "Summary",
  ];
export enum REproportyTypeEnum {
  Apartment = "Apartment",
  Villa = "Villa",
  Office = "Office",
  Building = "Building",
  Shop = "Shop",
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

export enum BulidingTypeEnum {
  Residential = 'Residential',
  Commercial = 'Commercial',
  Mixed = 'Mixed',
  Other = 'Other',
}


export type CategoryType = 'realEstate' | 'vehicle'| '';
export type ActionType = 'rent' | 'sell'| '';  
export type SubCategoryType = REproportyTypeEnum | VHproportyTypeEnum | ""; 

export interface Address {
  city: string;
  street: string;
  postal_code: number;
}

export interface Image {
  path: string[];
  primaryImage: string;
}

export enum FurnitureTypeEnum {
  Bed = "bed",
  TV = "TV",
  Fridge = "fridge",
  Table = "table",
  Chair = "chair",
  Freezer = "freezer",
  Cooker = "cooker",
  Microwave = "microwave",
  Wardrobe = "wardrobe",
  Shower = "shower",
  Bath = "bath",
  Rug = "rug",
  Sofa = "sofa",
}

export enum PiecesTypeEnum {
  Hall = "hall",
  LivingRoom = "livingroom",
  Bathroom = "bathroom",
  Kitchen = "kitchen",
  Bedroom = "bedroom",
  DiningRoom = "diningroom",
  Roof = "roof",
  Balcony = "balcony",
}

export interface Furniture {
  type: FurnitureTypeEnum;
  NbFurniture: number;
}

export interface Piece {
  type: PiecesTypeEnum;
  NbPiece: number;
}



export enum tagsEnum {
  Furnished = 'Furnished',
  Unfurnished = 'Unfurnished',
  New = 'New',
  Old = 'Old',
  Ground = 'Ground',
  Floor = 'Floor',
  ViewSea = 'ViewSea',
  AirConditioned = 'AirConditioned',
  S1 = 'S1',
  S2 = 'S2',
  S3 = 'S3',
  Used = 'Used',
  Diesel = 'Diesel',
  Electric = 'Electric',
  Automatic = 'Automatic',
  Manual = 'Manual',
}


export interface StepConfig {
  title: string;
  fields: (keyof MyFormData)[];
}

export const realEstateStepsConfig: StepConfig[] = [
    { title: "Category & Action", fields: ['category', 'action'] },
    { title: "Property Info", fields: ['Address', 'subCategory'] },
    { title: "Listing Details", fields: ['Furniture', 'Piece','Space','Nbfloor', 'floorNum', 'PetsAllowed', 'ConstructionYear', 'officeCapacity', 'BusinessType','BuildingType', 'garden', 'swimmingPool', 'SalePrice', 'RentPrice','description'] },
    { title: "Media", fields: ['Image'] },
    { title: "Final Details", fields: ['FullName', 'phone', 'availableDateforRent', 'Tag','availableDate', 'rentDuration'] },
    { title: "Summary", fields: ['Address', 'subCategory', 'Space', 'SalePrice', 'RentPrice','description', 'Image', 'FullName', 'phone'] },

  ];

export const VehicleStepsConfig: StepConfig[] = [
    { title: "Category & Action", fields: ['category', 'action'] },
    { title: "Property Info", fields: ['subCategory', 'Mileage', 'Color', 'Condition', 'Transmission', 'displacementMoto', 'Vehicledisplacement', 'Year', 'Brand', 'Model', 'FiscalPower', 'BodyType', 'Fuel', 'TruckType', 'OtherType', 'MotoSubType'] },
    { title: "Listing Details", fields: ['Address','SalePrice','RentPrice', 'description'] },
    { title: "Media", fields: ['Image'] },
  { title: "Final Details", fields: ['FullName', 'phone', 'availableDateforRent', 'Tag','availableDate', 'rentDuration'] },
    { title: "Summary", fields: ['category', 'action', 'Address', 'subCategory', 'SalePrice', 'RentPrice','description', 'Image', 'FullName', 'phone', 'availableDateforRent', 'availableDate'] },

  ];

export interface MyFormData {
  category: CategoryType,
  action: ActionType,
  state : PostState,  
  Address: Address;
  subCategory: SubCategoryType;
  Space?: number;
  SalePrice?: number; 
  RentPrice?: number;
  description: string;
  FullName: string;
  phone: string;
  availableDateforRent?: string;
  availableDate: string[]; // Use string[] instead of Date[]
  rentDuration?: string;
  Image: Image;
  isApproved : boolean;
  is_archived: boolean;
  Tag?: {
    tagName: string[];
  };

  Furniture?: Furniture[];
 
  Piece?:Piece[];
  Nbfloor?: number;
  floorNum?: number;
  PetsAllowed?: boolean;
  garden?: boolean;
  swimmingPool?: boolean;
  ConstructionYear?: number;
  officeCapacity?: number;
  BusinessType?: BusinessTypeEnum;
  BuildingType?: BulidingTypeEnum;
 
  Mileage?: number
  Color?: ColorEnum
  Condition?: ConditionEnum
  Transmission?: TransmissionEnum
  displacementMoto?: number
  Vehicledisplacement?: number
  Year?: number
  Brand?: string
  Model?: string
  below?: number
  above?: number
  FiscalPower?: number
  BodyType?: BodytypeEnum
  Fuel?: FuelEnum

  MotoSubType?: MotoEnum
  TruckType?: TruckTypesEnum
  OtherType?: OtherTypeEnum

}

export const initialState: MyFormData = {
    category: "",
    action: "",
    Image: {path: [], primaryImage: ""},
    Address: { city: "", street: "", postal_code:0 },
    subCategory: "", 
    description: "",
    FullName: "",
    phone: "",
    availableDateforRent: "",
    availableDate: [],
    state: PostState.Available, 
    Furniture: [],
     Piece: [
    { type: PiecesTypeEnum.Bedroom, NbPiece: 0 },
    { type: PiecesTypeEnum.Hall, NbPiece: 0 },
    { type: PiecesTypeEnum.LivingRoom, NbPiece: 0 },
    { type: PiecesTypeEnum.Bathroom, NbPiece: 0 },
    { type: PiecesTypeEnum.Kitchen, NbPiece: 0 },
    { type: PiecesTypeEnum.DiningRoom, NbPiece: 0 },
    { type: PiecesTypeEnum.Roof, NbPiece: 0 },
    { type: PiecesTypeEnum.Balcony, NbPiece: 0 }
  ],
    Nbfloor: 0,
    floorNum: 0,
    ConstructionYear: 0,
    PetsAllowed: false,
    garden: false,
    swimmingPool: false,
    officeCapacity: 0,
    BusinessType: BusinessTypeEnum.Other, 
    BuildingType: BulidingTypeEnum.Other, 

    rentDuration: "",
    Tag: {tagName:[]},
    Mileage: undefined,
    Color: ColorEnum.Other, // Provide a valid ColorEnum value
    Condition: ConditionEnum.Nouveau, // Provide a valid ConditionEnum value
    Transmission: TransmissionEnum.Manual, // Provide a valid TransmissionEnum value
    displacementMoto: undefined,
    Vehicledisplacement: undefined,
    Year: undefined,
    Brand: "",
    Model: "",
    below: undefined,
    above: undefined,
    FiscalPower: undefined,
    BodyType: BodytypeEnum.Other, // Provide a valid BodytypeEnum value
    Fuel: FuelEnum.Essence, // Provide a valid FuelEnum value

    MotoSubType: MotoEnum.Moped, // Provide a valid MotoEnum value
    TruckType: TruckTypesEnum.Truck, // Provide a valid TruckTypesEnum value
    OtherType: OtherTypeEnum.Forklift, // Provide a valid OtherTypeEnum value
    isApproved: false,
    is_archived: false,
};
