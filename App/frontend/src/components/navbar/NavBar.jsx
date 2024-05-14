import { Link } from "react-router-dom";
import { MdLocalConvenienceStore } from "react-icons/md";

const Navbar = () => {
  return (
    <header>
      <div>
      <Link to="/">
    <img src="/lethal-company-steamdb.png" alt="Lethal Company Icon" />
  </Link>
      </div>
      <h1>Lethal Database</h1>
      <nav>
        <a> <Link to="/">Home</Link> </a> |

        <a> <Link to="/employees">Employees</Link> </a> |

        <a>   <Link to="/monsters">Monsters</Link> </a> |

        <a>   <Link to="/lootitems">Loot Items</Link> </a> |

        <a>   <Link to="/moons">Moons</Link> </a> |

        <a>   <Link to="/trips">Trips</Link> </a> |

        <a>   <Link to="/tripshasmonsters">TripsHasMonsters</Link> </a> |

        <a>   <Link to="/tripshaslootitems">TripsHasLootItems</Link> </a> |

      </nav>
    </header>
  );
};

export default Navbar;
