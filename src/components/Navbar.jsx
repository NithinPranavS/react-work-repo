import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |
      <Link to="/offers">Offers</Link> |
      <Link to="/burgers">Burgers</Link> |
      <Link to="/fries">Fries</Link> |
      <Link to="/drinks">Drinks</Link>
    </nav>
  );
}

export default Navbar;