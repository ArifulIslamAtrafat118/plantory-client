import "./index.css";
import "./App.css";
import { RouterProvider } from "react-router";
import { router } from "./routes/AppRoute";

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
