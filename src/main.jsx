import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home": return <Home />;
      case "about": return <About />;
      case "search": return <SearchProducts />;
      default: return <div>Page not found</div>;
    }
  };

  return (
    <>
      <nav>
        <a href="#" onClick={e => { e.preventDefault(); setPage("home"); }}>Home</a>
        <a href="#" onClick={e => { e.preventDefault(); setPage("about"); }}>About</a>
        <a href="#" onClick={e => { e.preventDefault(); setPage("search"); }}>Search</a>
      </nav>
      {renderPage()}
    </>
  );
}

// ---------- Home Page ----------
function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6") // 3 + 1 + 2
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.log(err));
  }, []);

  if (!products.length) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <h1>Home</h1>
      <p>Check out our featured products:</p>

      {/* Row 1: 3 small cards */}
      <div className="row-grid row-3">
        {products.slice(0, 3).map(p => (
          <div key={p.id} className="card">
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <button onClick={() => alert(`Price: $${p.price}`)}>${p.price}</button>
          </div>
        ))}
      </div>

      {/* Row 2: 1 big card */}
      {products[3] && (
        <div className="row-grid row-1">
          <div className="card">
            <img src={products[3].thumbnail} alt={products[3].title} />
            <h3>{products[3].title}</h3>
            <button onClick={() => alert(`Price: $${products[3].price}`)}>${products[3].price}</button>
          </div>
        </div>
      )}

      {/* Row 3: 2 small cards */}
      <div className="row-grid row-2">
        {products.slice(4, 6).map(p => (
          <div key={p.id} className="card">
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <button onClick={() => alert(`Price: $${p.price}`)}>${p.price}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- About Page ----------
function About() {
  return (
    <div className="container">
      <h1>About Our Company</h1>
      <p>
        Welcome to <strong>MyCompany</strong>! We are a leading provider of innovative tech solutions
        for businesses and individuals worldwide. Our mission is to create high-quality products
        that simplify daily tasks and improve productivity.
      </p>
    </div>
  );
}

// ---------- Search Page ----------
function SearchProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const results = products.filter(p =>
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
        onChange={e => setSearch(e.target.value)}
      />
      <div className="row-grid row-3">
        {filtered.map(p => (
          <div key={p.id} className="card">
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <button onClick={() => alert(`Price: $${p.price}`)}>${p.price}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Render App ----------
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
