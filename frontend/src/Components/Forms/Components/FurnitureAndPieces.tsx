import React from "react";
import { useFormContext, Controller, useFieldArray } from "react-hook-form";
import Select from "react-select";
import { MyFormData, FurnitureTypeEnum, PiecesTypeEnum } from "../../../Types/FormTypes";

export const FurnitureSection: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<MyFormData>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "Furniture",
  });

  const furnitureOptions = Object.keys(FurnitureTypeEnum).map((key) => ({
    value: key,
    label: FurnitureTypeEnum[key as keyof typeof FurnitureTypeEnum],
  }));

  const addFurnitureItem = () => {
    append({ type: FurnitureTypeEnum.Chair, NbFurniture: 0 });
  };

  return (
    <div className="form-control w-full">
      <div className="label">
        <span className="label-text font-bold text-xl py-2">Furniture</span>
      </div>
      <div>
        {fields.map((item, index) => (
          <div key={item.id} className="flex items-center gap-4 mb-4">
            <div className="flex-grow">
              <label htmlFor={`Furniture[${index}].type`}>Type</label>
              <Controller
                name={`Furniture.${index}.type` as `Furniture.${number}.type`}
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={furnitureOptions}
                    className="basic-single"
                    classNamePrefix="select"
                    placeholder="Select furniture type"
                    onChange={(option) =>
                      field.onChange(
                        option ? option.value : FurnitureTypeEnum.Chair
                      )
                    }
                    value={furnitureOptions.find(
                      (option) => option.value === field.value
                    )}
                  />
                )}
              />
              {errors.Furniture?.[index]?.type && (
                <p className="text-red-500">
                  {(errors.Furniture[index] as any)?.type?.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`Furniture[${index}].NbFurniture`}>Number</label>
              <Controller
                name={
                  `Furniture.${index}.NbFurniture` as `Furniture.${number}.NbFurniture`
                }
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    placeholder="Number of items"
                    className="input input-bordered w-full"
                    value={field.value || 0}
                  />
                )}
              />
              {errors.Furniture?.[index]?.NbFurniture && (
                <p className="text-red-500">
                  {(errors.Furniture[index] as any)?.NbFurniture?.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => remove(index)}
              className="btn btn-danger"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addFurnitureItem}
          className="btn btn-primary mt-4"
        >
          Add Furniture
        </button>
      </div>
    </div>
  );
};



export const PiecesSection: React.FC = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<MyFormData>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "Piece",
  });

  const pieceOptions = Object.keys(PiecesTypeEnum).map((key) => ({
    value: key,
    label: PiecesTypeEnum[key as keyof typeof PiecesTypeEnum],
  }));

  const addPieceItem = () => {
    append({ type: PiecesTypeEnum.Hall, NbPiece: 0 });
  };

  return (
    <div className="form-control w-full">
      <div className="label">
        <span className="label-text font-bold text-xl py-2">Rooms</span>
      </div>
      <div>
        {fields.map((item, index) => (
          <div key={item.id} className="flex items-center gap-4 mb-4">
            <div className="flex-grow">
              <label htmlFor={`Piece[${index}].type`}>Type</label>
              <Controller
                name={`Piece.${index}.type` as `Piece.${number}.type`}
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={pieceOptions}
                    className="basic-single"
                    classNamePrefix="select"
                    placeholder="Select room type"
                    onChange={(option) =>
                      field.onChange(
                        option ? option.value : PiecesTypeEnum.Hall
                      )
                    }
                    value={pieceOptions.find(
                      (option) => option.value === field.value
                    )}
                  />
                )}
              />
              {errors.Piece?.[index]?.type && (
                <p className="text-red-500">
                  {(errors.Piece[index] as any)?.type?.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor={`Piece[${index}].NbPiece`}>Number</label>
              <Controller
                name={`Piece.${index}.NbPiece` as `Piece.${number}.NbPiece`}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="number"
                    placeholder="Number of rooms"
                    className="input input-bordered w-full"
                    value={field.value || 0}
                  />
                )}
              />
              {errors.Piece?.[index]?.NbPiece && (
                <p className="text-red-500">
                  {(errors.Piece[index] as any)?.NbPiece?.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => remove(index)}
              className="btn btn-danger"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addPieceItem}
          className="btn btn-primary mt-4"
        >
          Add Room
        </button>
      </div>
    </div>
  );
};



// export const PiecesSection: React.FC = () => {
//   const {
//     register,
//     formState: { errors },
//   } = useFormContext<MyFormData>();

//   return (
//     <label className="form-control w-full">
//       <div className="label">
//         <span className="label-text font-bold text-xl py-2">Rooms</span>
//       </div>
//       <div className="grid grid-cols-4 gap-4">
//         <div>
//           <label htmlFor="bedroom">Bedroom</label>
//           <input
//             {...register("Piece.bedroom")}
//             type="number"
//             placeholder="Number of bedrooms"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.bedroom && (
//             <p className="text-red-500">{errors.Piece.bedroom.message}</p>
//           )}
//         </div>
//         <div>
//           <label htmlFor="hall">Hall</label>
//           <input
//             {...register("Piece.hall")}
//             type="number"
//             placeholder="Number of halls"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.hall && (
//             <p className="text-red-500">{errors.Piece.hall.message}</p>
//           )}
//         </div>
//         <div>
//           <label htmlFor="livingroom">Living Room</label>
//           <input
//             {...register("Piece.livingroom")}
//             type="number"
//             placeholder="Number of living rooms"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.livingroom && (
//             <p className="text-red-500">{errors.Piece.livingroom.message}</p>
//           )}
//         </div>
//         <div>
//           <label htmlFor="bathroom">Bathroom</label>
//           <input
//             {...register("Piece.bathroom")}
//             type="number"
//             placeholder="Number of bathrooms"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.bathroom && (
//             <p className="text-red-500">{errors.Piece.bathroom.message}</p>
//           )}
//         </div>
//         <div>
//           <label htmlFor="kitchen">Kitchen</label>
//           <input
//             {...register("Piece.kitchen")}
//             type="number"
//             placeholder="Number of kitchens"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.kitchen && (
//             <p className="text-red-500">{errors.Piece.kitchen.message}</p>
//           )}
//         </div>
//         <div>
//           <label htmlFor="diningroom">Dining Room</label>
//           <input
//             {...register("Piece.diningroom")}
//             type="number"
//             placeholder="Number of dining rooms"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.diningroom && (
//             <p className="text-red-500">{errors.Piece.diningroom.message}</p>
//           )}
//         </div>
//         <div>
//           <label htmlFor="roof">Roof</label>
//           <input
//             {...register("Piece.roof")}
//             type="number"
//             placeholder="Number of roofs"
//             className="input input-bordered w-full"
//           />
//           {errors.Piece?.roof && (
//             <p className="text-red-500">{errors.Piece.roof.message}</p>
//           )}
//         </div>
//       </div>
//     </label>
//   );
// };
