import { useEffect, useState } from "react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import ProductDetails from "../components/ProductDetails";

const Furniture = ({ darkMode }) => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFurniture = async () => {
      try {
       const res = await api.get("/api/properties");

        const filtered = res.data.filter(
          (p) => p.category && ["furniture", "bed", "sofa", "table"].includes(p.category.toLowerCase().trim()),
        );
        setProducts(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFurniture();
  }, []);

  const bg = darkMode ? "#121212" : "#FDFBF7";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";

  if (loading)
    return (
      <div style={{ textAlign: "center", padding: "100px", color: textColor }}>
        Loading Furniture Collection...
      </div>
    );

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: bg,
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "800",
          color: textColor,
          margin: "0 0 8px 0",
        }}
      >
        Furniture Collection
      </h1>
      <p style={{ color: subTextColor, marginBottom: "30px" }}>
        Showing {products.length} furniture products available for monthly
        rental.
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "flex-start",
        }}
      >
        {products.map((p) => (
          <PropertyCard
            key={p._id}
            property={p}
            onSelectProduct={(p) => setSelectedProduct(p)}
            darkMode={darkMode}
          />
        ))}
      </div>
      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          darkMode={darkMode}
        />
      )}
    </div>
  );
};

export default Furniture;
