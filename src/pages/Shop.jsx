import { useState } from "react";

import Navbar from "../components/Navbar";
import ShopBanner from "../components/ShopBanner";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
// import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

function Shop() {

  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />

      <ShopBanner />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        selected={selected}
        setSelected={setSelected}
      />

      <ProductGrid
        selected={selected}
        search={search}
      />

      {/* <Pagination /> */}

      <Footer />
    </>
  );
}

export default Shop; 