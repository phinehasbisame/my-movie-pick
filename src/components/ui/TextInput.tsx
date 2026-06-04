import type { TextInputProps } from "../../interfaces/ui";

export default function TextInput({
  name,
  value,
  type = "text",
  placeholder,
  onChange,
}: TextInputProps) {
  return (
    <input
      name={name}
      value={value}
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      className="bg-white py-2 px-4 text-sm rounded-full placeholder:text-sm font-medium placeholder:text-gray-700"
    />
  );
}
