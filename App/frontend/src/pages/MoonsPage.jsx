//Citation for the following MoonsPage file and function:
//Date: 05/12/2024
//Based on and adapted from the OSU CS340 React Starter App code provided:
//Source URL: https://github.com/osu-cs340-ecampus/react-starter-app

import { Routes, Route, Link } from "react-router-dom";
import CreateMoon from "../components/Moons/CreateMoon";
import MoonsTable from "../components/Moons/MoonsTable";
import UpdateMoon from "../components/Moons/UpdateMoon";

function MoonsPage() {
  return (
    <div>
      <h1>Moons Page</h1>
      <nav>

      <a> <Link to="/moons">Moons Table</Link> </a> |

      <a> <Link to="/moons/add">Add Moon</Link> </a> |

      </nav>
      <Routes>
        <Route path="/" element={<MoonsTable />} />
        <Route path="/add" element={<CreateMoon />} />
        <Route path="/edit/:id" element={<UpdateMoon />} />
      </Routes>
    </div>
  );
}

export default MoonsPage;
