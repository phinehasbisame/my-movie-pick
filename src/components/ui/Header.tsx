import { NavLink } from "react-router-dom";
import SearchInput from "./SearchInput";

const Header = () => {
  return (
    <header className="py-5 px-20 bg-black flex items-center justify-center sticky top-0 inset-x-0">
      <nav className="flex items-center gap-10">
        <NavLink
          to={`/`}
          className={({ isActive }) =>
            `${isActive ? "text-amber-500" : "text-white"} font-semibold text-sm`
          }
        >
          Home
        </NavLink>
        <NavLink
          to={`/genre`}
          className={({ isActive }) =>
            `${isActive ? "text-amber-500" : "text-white"} font-semibold text-sm`
          }
        >
          Genre
        </NavLink>
        <SearchInput />
        <NavLink
          to={`/movies`}
          className={({ isActive }) =>
            `${isActive ? "text-amber-500" : "text-white"} font-semibold text-sm`
          }
        >
          Movies
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
