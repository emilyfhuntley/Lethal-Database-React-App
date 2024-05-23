//Citation for the following MonstersPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateMonster from "../components/Monsters/CreateMonster";
import MonstersTable from "../components/Monsters/MonstersTable";
import UpdateMonster from "../components/Monsters/UpdateMonster";

function MonstersPage() {
  return (
    <div>
      <h1>Monsters Page</h1>
      <nav>

          <a> <Link to="/monsters">Monsters Table</Link> </a> |

          <a> <Link to="/monsters/add">Add Monster</Link> </a> |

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
