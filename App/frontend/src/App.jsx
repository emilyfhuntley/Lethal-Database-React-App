import "./App.css";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PeoplePage from "./pages/PeoplePage";
import PlanetPage from "./pages/PlanetsPage";
import EmployeesPage from "./pages/EmployeesPage";
import MonstersPage from "./pages/MonstersPage";
import LootItemsPage from "./pages/LootItemsPage";
import MoonsPage from "./pages/MoonsPage";
import TripsPage from "./pages/TripsPage";
import TripsHasMonstersPage from "./pages/TripsHasMonstersPage";
import TripsHasLootItemsPage from "./pages/TripsHasLootItemsPage";
import Navbar from "./components/navbar/NavBar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/people/*" element={<PeoplePage />} />
        <Route path="/planets/*" element={<PlanetPage />} />
        <Route path="/employees/*" element={<EmployeesPage />} />
        <Route path="/monsters/*" element={<MonstersPage />} />
        <Route path="/lootitems/*" element={<LootItemsPage />} />
        <Route path="/moons/*" element={<MoonsPage />} />
        <Route path="/trips/*" element={<TripsPage />} />
        <Route path="/tripshasmonsters/*" element={<TripsHasMonstersPage />} />
        <Route path="/tripshaslootitems/*" element={<TripsHasLootItemsPage />} />
      </Routes>
    </>
  );
}

export default App;
