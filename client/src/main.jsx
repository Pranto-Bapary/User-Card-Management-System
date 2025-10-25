import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Layout from "./components/Layout";
import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route } from "react-router";
import { Home } from "./pages/Home";
import AddUser from "./pages/AddUser";
import UpdateUser from "./pages/UpdateUser";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" Component={Layout}>
      <Route index Component={Home} />
      <Route path="adduser" Component={AddUser}/>
      <Route path="updateuser" Component={UpdateUser}/>
      <Route path="updateuser/:id" Component={UpdateUser}/>
    </Route>
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
