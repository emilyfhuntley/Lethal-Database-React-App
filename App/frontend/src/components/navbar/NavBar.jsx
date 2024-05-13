import { Link } from "react-router-dom";
import { MdLocalConvenienceStore } from "react-icons/md";

const Navbar = () => {
  return (
    <header>
      <div>
        <Link to="/">
          <MdLocalConvenienceStore size={80} />
        </Link>
      </div>
      <h1>Lethal Database</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/employees">Employees</Link>
          </li>
          <li>
            <Link to="/monsters">Monsters</Link>
          </li>
          <li>
            <Link to="/lootitems">Loot Items</Link>
          </li>
          <li>
            <Link to="/moons">Moons</Link>
          </li>
          <li>
            <Link to="/trips">Trips</Link>
          </li>
          <li>
            <Link to="/tripshasmonsters">TripsHasMonsters</Link>
          </li>
          <li>
            <Link to="/tripshaslootitems">TripsHasLootItems</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
