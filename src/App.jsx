import "./index.css";
import "./App.css";
import { RouterProvider } from "react-router";
import { router } from "./routes/AppRoute";
import LoadingSpinner from "./utils/LoadingSpinner";

function App() {
  return (
    <>
      <RouterProvider router={router} />
      {/* <LoadingSpinner/> */}
    </>
  );
}

export default App;
