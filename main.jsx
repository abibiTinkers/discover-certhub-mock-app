import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FormCreationTab from "./components/FormCreationTab.jsx";
/*createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)*/
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

function CreationHeaderRouter() {
  return <RouterProvider router={router} />;
}
export default CreationHeaderRouter;
