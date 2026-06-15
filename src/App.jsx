import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./components/Home";
import Burgers from "./components/Burgers";
import Fries from "./components/Fries";
import Drinks from "./components/Drinks";
import Offers from "./components/Offers";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/burgers" element={<Burgers />} />
        <Route path="/fries" element={<Fries />} />
        <Route path="/drinks" element={<Drinks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;