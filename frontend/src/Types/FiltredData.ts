import { MyFormData } from "./FormTypes"


// const FiltredData = (data: MyFormData): MyFormData => {
//   const commonFields = ['category', 'action', 'subCategory','City','address', 'Name', 'description', 'selectedDates','images'];
//   let specificFields: string[] = [];

//   if (data.category === 'vehicle' && data.action === 'sell' && data.subCategory === 'Cars') {
//             specificFields = ['Mileage', 'Color', 'Transmission', 'Condition', 'Vehiculedisplacement', 'Year', 'Brand', 'Model', 'SalePrice', 'BodyType', 'Fuel', 'FiscalPower'];
//     }else if (data.category === 'vehicle' && data.action === 'rent' && data.subCategory === 'Cars') {
//             specificFields = ['Mileage', 'Color', 'Transmission', 'Condition', 'Vehiculedisplacement', 'Year', 'Brand', 'Model', 'RentPrice', 'BodyType', 'Fuel', 'FiscalPower', 'availableDateforRent'];

//     }else if (data.category === 'vehicle' && data.action === 'sell' && data.subCategory === 'Motos') {
//                 specificFields = ['Mileage', 'Color', 'Condition', 'Transmission', 'displacementMoto', 'Year', 'SalePrice']

//     }else  if (data.category === 'vehicle' && data.action === 'rent' && data.subCategory === 'Motos') {
//                 specificFields = ['Mileage', 'Color', 'Condition', 'Transmission', 'displacementMoto', 'Year', 'RentPrice', 'availableDateforRent']

//     }else if (data.category === 'vehicle' && data.action === 'sell' && data.subCategory === 'Truck'){
//             specificFields = ['Mileage', 'Color', 'Condition', 'Transmission', 'TruckType','Brand', 'Model', 'Fuel', 'Year', 'SalePrice']

//     }else if (data.category === 'vehicle' && data.action === 'rent' && data.subCategory === 'Truck'){
//             specificFields = ['Mileage', 'Color', 'Condition', 'Transmission', 'TruckType','Brand', 'Model', 'Fuel', 'Year', 'RentPrice', 'availableDateforRent']
//     }else if (data.category === 'vehicle' && data.action === 'sell' && data.subCategory === 'Other'){
//             specificFields = ['Color', 'Condition', 'Transmission', 'OtherType','Brand', 'Model', 'Fuel', 'Year', 'SalePrice']
//     }else if (data.category === 'vehicle' && data.action === 'rent' && data.subCategory === 'Other'){
//             specificFields = ['Color', 'Condition', 'Transmission', 'OtherType','Brand', 'Model', 'Fuel', 'Year', 'RentPrice', 'availableDateforRent']
//     }else if (data.category === 'realEstate' && data.action === 'sell'){
//             specificFields = ['City', 'Space', 'SalePrice']
//     }else if (data.category === 'realEstate' && data.action === 'rent'){
//             specificFields = ['City', 'Space', 'RentPrice','availableDateforRent']
//     }

//     const releventFields = [...commonFields, ...specificFields];
//   let filtredData: MyFormData = {} as MyFormData;

//     releventFields.forEach(field => {
//         if (data[field] !== undefined && data[field] !== '') {
//             filtredData[field] = data[field];
//         }
//     });

//     Object.keys(data).forEach(key => {
//         if(!releventFields.includes(key)) {
//             filtredData[key] = undefined;
//         }
//     }); 
//     return filtredData;
// }

// export default FiltredData