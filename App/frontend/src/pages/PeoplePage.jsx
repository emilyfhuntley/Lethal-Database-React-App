import { Routes, Route, Link } from "react-router-dom";
import CreatePerson from "../components/bsg_people/CreatePerson";
import PeopleTable from "../components/bsg_people/PersonTable";
import UpdatePerson from "../components/bsg_people/UpdatePerson";

function PeoplePage() {
  return (
    <div>
      <h1>BSG People Page</h1>
      <nav>
      <a> <Link to="/people">BSG People Table</Link> </a> |

          <a> <Link to="/people/add">Add BSG Person</Link> </a> |

      </nav>
      <Routes>
        <Route path="/" element={<PeopleTable />} />
        <Route path="/add" element={<CreatePerson />} />
        <Route path="/edit/:id" element={<UpdatePerson />} />
      </Routes>
    </div>
  );
}

export default PeoplePage;
