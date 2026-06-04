import { createBrowserRouter } from "react-router-dom";
import Layout from "../app/layout";
import HomePage from "../app/page";
import GenrePage from "../app/genre/page";
import MoviePage from "../app/movies/page";

// lazy load components to optimize performance

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "genre", Component: GenrePage },
      { path: "movies", Component: MoviePage}
    ],
  },
]);

export default router;
