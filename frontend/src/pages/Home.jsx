import { useEffect, useState, useCallback } from "react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import ProductDetails from "../components/ProductDetails";

const Home = ({ token, darkMode }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [myBookings, setMyBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoriesList = [
    { id: "all", name: "All Catalog" },
    { id: "furniture", name: "Furniture" },
    { id: "appliance", name: "Appliances" },
    { id: "bed", name: "Beds" },
    { id: "sofa", name: "Sofas" },
    { id: "table", name: "Tables" },
    { id: "fridge", name: "Fridges" },
    { id: "washing machine", name: "Washers" },
    { id: "tv", name: "Smart TVs" },
  ];

  // Robust filter and search logic
  const applyFilters = useCallback((catId, query, allProducts) => {
    let temp = [...allProducts];

    // 1. Category Filter
    if (catId !== "all") {
      temp = temp.filter((p) => {
        const prodCat = (p.category || "").toLowerCase().trim();
        if (catId === "furniture") {
          return ["furniture", "bed", "sofa", "table"].includes(prodCat);
        }
        if (catId === "appliance") {
          return ["appliance", "fridge", "washing machine", "tv"].includes(
            prodCat,
          );
        }
        return prodCat === catId.toLowerCase().trim();
      });
    }

    // 2. Search Query Filter (Works across title, description, location, category)
    if (query && query.trim() !== "") {
      const q = query.toLowerCase().trim();
      temp = temp.filter(
        (p) =>
          (p.title || "").toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.location || "").toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q),
      );
    }

    setFilteredProducts(temp);
  }, []);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await api.get("/api/properties");
        setProducts(res.data);
        applyFilters(selectedCategory, searchQuery, res.data);

        if (token) {
          const bRes = await api.get("/api/bookings/my-bookings", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setMyBookings(bRes.data);
        }
      } catch (err) {
        console.error("Fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [token, applyFilters]);

  // Trigger filters whenever category or search query changes
  useEffect(() => {
    if (products.length > 0) {
      applyFilters(selectedCategory, searchQuery, products);
    }
  }, [selectedCategory, searchQuery, products, applyFilters]);

  const bg = darkMode ? "#121212" : "#FDFBF7";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const cardBg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const border = darkMode ? "#333333" : "#EAEAEA";

  if (loading)
    return (
      <div style={{ textAlign: "center", padding: "100px", color: textColor }}>
        Loading catalog...
      </div>
    );

  return (
    <div
      style={{
        backgroundColor: bg,
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        color: textColor,
      }}
    >
      {/* HERO SECTION */}
      <section
        style={{
          background: "#111111",
          color: "#FFFFFF",
          padding: "60px 20px",
          textAlign: "center",
          borderRadius: "0 0 30px 30px",
        }}
      >
        <h1
          style={{ fontSize: "36px", fontWeight: "800", marginBottom: "10px" }}
        >
          Furniture and Appliance Rental
        </h1>
        <p style={{ color: "#AAAAAA", marginBottom: "30px", fontSize: "15px" }}>
          Flexible monthly subscriptions for smart urban living.
        </p>
        <div
          style={{
            display: "flex",
            background: "#FFFFFF",
            padding: "8px 16px",
            borderRadius: "14px",
            maxWidth: "520px",
            margin: "0 auto",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Search products by title, category, city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: "none",
              width: "100%",
              outline: "none",
              fontSize: "14px",
              color: "#111",
              background: "transparent",
            }}
          />
          <button
            onClick={() =>
              applyFilters(selectedCategory, searchQuery, products)
            }
            style={{
              background: "#F2542D",
              color: "#FFF",
              border: "none",
              padding: "10px 20px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "13px",
            }}
          >
            Search
          </button>
        </div>
      </section>

      {/* ACTIVE BOOKINGS PREVIEW */}
      {token && myBookings.length > 0 && (
        <div
          style={{
            maxWidth: "1100px",
            margin: "30px auto 0 auto",
            padding: "0 20px",
          }}
        >
          <div
            style={{
              background: cardBg,
              padding: "20px",
              borderRadius: "16px",
              border: `1px solid ${border}`,
            }}
          >
            <h3
              style={{
                margin: "0 0 14px 0",
                fontSize: "16px",
                fontWeight: "700",
              }}
            >
              Active Rental Subscriptions ({myBookings.length})
            </h3>
            <div style={{ display: "flex", gap: "14px", overflowX: "auto" }}>
              {myBookings.map((b) => (
                <div
                  key={b._id}
                  style={{
                    minWidth: "220px",
                    background: darkMode ? "#2A2A2A" : "#FAFAFA",
                    border: `1px solid ${border}`,
                    padding: "12px",
                    borderRadius: "10px",
                  }}
                >
                  <h4
                    style={{
                      margin: "0 0 4px 0",
                      fontSize: "13px",
                      fontWeight: "600",
                    }}
                  >
                    {b.property?.title || "Rented Product"}
                  </h4>
                  <p
                    style={{ margin: 0, fontSize: "12px", color: subTextColor }}
                  >
                    Tenure: {b.selectedTenure || 6} Months (INR{" "}
                    {b.property?.price}/mo)
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY SELECTOR */}
      <section
        style={{ maxWidth: "1100px", margin: "40px auto", padding: "0 20px" }}
      >
        <h2
          style={{ fontSize: "22px", fontWeight: "800", marginBottom: "16px" }}
        >
          Filter Catalog
        </h2>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                background:
                  selectedCategory === cat.id
                    ? "#F2542D"
                    : darkMode
                      ? "#2A2A2A"
                      : "#EEEEEE",
                color: selectedCategory === cat.id ? "#FFFFFF" : textColor,
                padding: "10px 20px",
                borderRadius: "20px",
                border: "none",
                fontWeight: "600",
                fontSize: "13px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS DISPLAY GRID */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "40px auto 60px auto",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "700" }}>
            {selectedCategory === "all"
              ? "All Catalog Products"
              : `${selectedCategory.toUpperCase()} Section`}
          </h2>
          <span style={{ fontSize: "13px", color: subTextColor }}>
            Found {filteredProducts.length} items
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            justifyContent: "center",
          }}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <PropertyCard
                key={p._id}
                property={p}
                onSelectProduct={(p) => setSelectedProduct(p)}
                darkMode={darkMode}
              />
            ))
          ) : (
            <div
              style={{
                padding: "60px",
                textAlign: "center",
                color: subTextColor,
                background: cardBg,
                borderRadius: "16px",
                border: `1px solid ${border}`,
                width: "100%",
              }}
            >
              No items found matching your search or filter.
            </div>
          )}
        </div>
      </section>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          darkMode={darkMode}
        />
      )}

      <footer
        style={{
          background: darkMode ? "#1A1A1A" : "#111111",
          color: "#888888",
          padding: "40px 20px",
          textAlign: "center",
          fontSize: "12px",
        }}
      >
        RentEase Furniture and Appliance Rental Platform. Project Submission
        Build.
      </footer>
    </div>
  );
};

export default Home;
