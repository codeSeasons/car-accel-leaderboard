import { useRoutes } from "react-router-dom";
import { routes } from "./router.jsx";
import NavBar from "../components/NavBar.jsx";

export default function App() {
  const element = useRoutes(routes);

  return (
    <div className="container">
      <NavBar />
      {element}
    </div>
  );
}