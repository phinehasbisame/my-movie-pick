import { useState, type ChangeEvent } from "react";
import TextInput from "./TextInput";

export default function SearchInput() {
  const [search, setSearch] = useState<string>("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setSearch(value);
  };
  return (
    <form>
      <TextInput
        name="search"
        value={search}
        placeholder="Search movies..."
        onChange={handleChange}
      />
    </form>
  );
}
