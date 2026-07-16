import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Wishlist from "./pages/Wishlist";
import Product from "./pages/Product";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop />} />

         <Route path="/wishlist" element={<Wishlist />} />

         <Route path="/product" element={<Product />} />

         


      </Routes>

    </BrowserRouter>
  );
}

export default App;