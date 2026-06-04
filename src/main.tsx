import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./app/global.css";
import router from "./routes/route.ts";
import QueryProvider from "./context/QueryProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <QueryProvider>
    <RouterProvider router={router} />
  </QueryProvider>,
);
