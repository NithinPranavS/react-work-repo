import { NavLink } from "react-router-dom";

function CategoryBar() {
  return (
    <div className="category-bar">
      <NavLink to="/offers">Offers</NavLink>
      <NavLink to="/burgers">Burgers</NavLink>
      <NavLink to="/fries">Fries</NavLink>
      <NavLink to="/drinks">Cold Drinks</NavLink>
      <NavLink to="/desserts">Desserts</NavLink>
      <NavLink to="/sauces">Sauces</NavLink>
    </div>
  );
}

export default CategoryBar;