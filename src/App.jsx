import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router";

// ----------- Pages -----------

const Home = () => (
  <div className="container">
    <h1>Home</h1>
    <p>Welcome to the React 3-page website.</p>
  </div>
);

const About = () => (
  <div className="container">
    <h1>About</h1>
    <p>This version uses normal fetch API and NO Redux.</p>
  </div>
);

const SearchProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  // Fetch API normally
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.log(err));
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      const results = products.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
      setFiltered(results);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, products]);

  return (
    <div className="container">
      <h1>Search Products</h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((p) => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
};

// ----------- App + Routes -----------

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/search">Search</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/search" element={<SearchProducts />} />
      </Routes>
    </>
  );
}
