import { Routes, Route, Link } from "react-router-dom";
import CreateMonster from "../components/Monsters/CreateMonster";
import MonstersTable from "../components/Monsters/MonstersTable";
import UpdateMonster from "../components/Monsters/UpdateMonster";

function MonstersPage() {
  return (
    <div>
      <h1>Monsters Page</h1>
      <nav>
        <ul>
          <li>
            <Link to="/monsters">Monsters Table</Link>
          </li>
          <li>
            <Link to="/monsters/add">Add Monster</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<MonstersTable />} />
        <Route path="/add" element={<CreateMonster />} />
        <Route path="/edit/:id" element={<UpdateMonster />} />
      </Routes>
    </div>
  );
}

export default MonstersPage;
