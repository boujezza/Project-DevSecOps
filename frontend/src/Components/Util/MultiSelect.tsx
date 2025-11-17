// import React from "react";
// import Select from "react-select";

// const options = [
//   { tag: "Furnished" },
//   { tag: "Unfurnished" },
//   { tag: "New" },
//   { tag: "Old" },
//   { tag: "Ground" },
//   { tag: "Floor" },
//   { tag: "ViewSea" },
//   { tag: "AirConditioned" },
//   { tag: "S1" },
//   { tag: "S2" },
//   { tag: "S3" },
//   { tag: "Used" },
//   { tag: "Diesel" },
//   { tag: "Electric" },
//   { tag: "Automatic" },
//   { tag: "Manual" },
// ];

// interface MultiSelectProps {
//   onChange: (selectedOptions: any) => void;
//   value: any;
// }

// const MultiSelect: React.FC<MultiSelectProps> = ({ onChange, value }) => {
//   return (
//     <Select
//       isMulti
//       options={options}
//       onChange={onChange}
//       value={value}
//       className="w-full max-w-xs z-10"
//     />
//   );
// };

// export default MultiSelect;

// import React from "react";
// import Select, {
//   components,
//   OptionProps,
//   SingleValueProps,
// } from "react-select";

// // Define your options with only a tag property
// const options = [
//   { tag: "Furnished" },
//   { tag: "Unfurnished" },
//   { tag: "New" },
//   { tag: "Old" },
//   { tag: "Ground" },
//   { tag: "Floor" },
//   { tag: "ViewSea" },
//   { tag: "AirConditioned" },
//   { tag: "S1" },
//   { tag: "S2" },
//   { tag: "S3" },
//   { tag: "Used" },
//   { tag: "Diesel" },
//   { tag: "Electric" },
//   { tag: "Automatic" },
//   { tag: "Manual" },
// ];

// // Define the type for the option
// interface OptionType {
//   tag: string;
//   value: string;
// }

// // Custom Option component to display only the tag
// const CustomOption: React.FC<OptionProps<OptionType>> = (props) => {
//   return <components.Option {...props}>{props.data.tag}</components.Option>;
// };

// // Custom SingleValue component to display only the tag
// const CustomSingleValue: React.FC<SingleValueProps<OptionType>> = (props) => {
//   return (
//     <components.SingleValue {...props}>{props.data.tag}</components.SingleValue>
//   );
// };

// interface MultiSelectProps {
//   onChange: (selectedOptions: any) => void;
//   value: any;
// }

// const MultiSelect: React.FC<MultiSelectProps> = ({ onChange, value }) => {
//   // Map the options to the format that react-select expects
//   const formattedOptions = options.map((option) => ({
//     value: option.tag,
//     tag: option.tag,
//   }));

//   return (
//     <Select
//       isMulti
//       options={formattedOptions}
//       onChange={onChange}
//       value={value}
//       className="select select-bordered w-full"
//       components={{ Option: CustomOption, SingleValue: CustomSingleValue }}
//       getOptionLabel={(option) => option.tag}
//       getOptionValue={(option) => option.tag}
//     />
//   );
// };

// export default MultiSelect;


import React from "react";
import Select, {
  components,
  OptionProps,
  SingleValueProps,
} from "react-select";
import { FaHashtag } from "react-icons/fa"; // Import the hashtag icon
import "tailwindcss/tailwind.css";

// Define your options with only a tag property
const options = [
  { tag: "Furnished" },
  { tag: "Unfurnished" },
  { tag: "New" },
  { tag: "Old" },
  { tag: "Ground" },
  { tag: "Floor" },
  { tag: "ViewSea" },
  { tag: "AirConditioned" },
  { tag: "S1" },
  { tag: "S2" },
  { tag: "S3" },
  { tag: "Used" },
  { tag: "Diesel" },
  { tag: "Electric" },
  { tag: "Automatic" },
  { tag: "Manual" },
];

// Define the type for the option
interface OptionType {
  tag: string;
  value: string;
}

// Custom Option component to display the hashtag icon and the tag
const CustomOption: React.FC<OptionProps<OptionType>> = (props) => {
  return (
    <components.Option {...props}>
      <FaHashtag className="mr-2" /> {props.data.tag}
    </components.Option>
  );
};

// Custom SingleValue component to display the hashtag icon and the tag
const CustomSingleValue: React.FC<SingleValueProps<OptionType>> = (props) => {
  return (
    <components.SingleValue {...props}>
      <FaHashtag className="mr-2" /> {props.data.tag}
    </components.SingleValue>
  );
};

interface MultiSelectProps {
  onChange: (selectedOptions: any) => void;
  value: any;
}

const MultiSelect: React.FC<MultiSelectProps> = ({ onChange, value }) => {
  // Map the options to the format that react-select expects
  const formattedOptions = options.map((option) => ({
    value: option.tag,
    tag: option.tag,
  }));

  return (
    <Select
      isMulti
      options={formattedOptions}
      onChange={onChange}
      value={value}
      className="w-full border border-gray-300 rounded-md"
      classNamePrefix="multi-select"
      components={{ Option: CustomOption, SingleValue: CustomSingleValue }}
      getOptionLabel={(option) => option.tag}
      getOptionValue={(option) => option.tag}
      placeholder="Select tags..."
      styles={{
        control: (provided) => ({
          ...provided,
          border: "none",
          boxShadow: "none",
        }),
        valueContainer: (provided) => ({
          ...provided,
          padding: "0.5rem",
        }),
        multiValue: (provided) => ({
          ...provided,
          backgroundColor: "#e5e7eb",
          borderRadius: "0.375rem",
        }),
        multiValueLabel: (provided) => ({
          ...provided,
          color: "#374151",
        }),
        multiValueRemove: (provided) => ({
          ...provided,
          color: "#6b7280",
        }),
        dropdownIndicator: (provided) => ({
          ...provided,
          color: "#6b7280",
        }),
      }}
    />
  );
};

export default MultiSelect;
