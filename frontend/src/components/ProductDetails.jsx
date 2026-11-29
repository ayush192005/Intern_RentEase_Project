import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { getPlaceholderImage } from "../utils/placeholder";

const ProductDetails = ({ product, onClose, darkMode }) => {
  const [tenure, setTenure] = useState(6);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!product) return null;

  const basePrice = product.price || 500;
  const calculateMonthlyRent = (months) => {
    if (months === 3) return Math.round(basePrice * 1.2);
    if (months === 12) return Math.round(basePrice * 0.85);
    return basePrice;
  };

  const currentMonthlyRent = calculateMonthlyRent(tenure);

  const bg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const border = darkMode ? "#333333" : "#EEEEEE";

  const handleRent = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please log in first.");

      await api.post(
        "/api/bookings/book",
        {
          propertyId: product._id,
          selectedTenure: tenure,
          deliveryDate: new Date(),
          deliveryAddress: product.location || "User Home Address",
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      onClose();
      // Redirect straight to the My Bookings page after a successful booking
      navigate("/my-bookings", { state: { justBooked: product.title } });
    } catch (err) {
      const reason =
        err.response?.data?.error ||
        err.response?.data?.msg ||
        err.response?.data?.message;
      alert(reason ? `Failed to rent item: ${reason}` : "Failed to rent item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          background: bg,
          color: textColor,
          borderRadius: "24px",
          width: "90%",
          maxWidth: "850px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "30px",
          position: "relative",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            border: "none",
            background: darkMode ? "#333" : "#F0F0F0",
            color: textColor,
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          X
        </button>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
          }}
        >
          <div>
            <img
              src={product.image || getPlaceholderImage(product)}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getPlaceholderImage(product);
              }}
              alt={product.title}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "cover",
                borderRadius: "16px",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "12px",
                  background: darkMode ? "#333" : "#F5F5F7",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontWeight: "600",
                  color: subTextColor,
                }}
              >
                {product.category?.toUpperCase() || "CATALOG"}
              </span>
              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  margin: "12px 0 8px 0",
                  color: textColor,
                }}
              >
                {product.title}
              </h1>
              <p
                style={{
                  fontSize: "14px",
                  color: subTextColor,
                  lineHeight: "1.5",
                }}
              >
                {product.description}
              </p>

              <div
                style={{
                  margin: "20px 0",
                  padding: "16px",
                  background: darkMode ? "#2A2A2A" : "#FAFAFA",
                  borderRadius: "12px",
                  display: "flex",
                  justifyContent: "space-around",
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: "11px",
                      color: subTextColor,
                      display: "block",
                    }}
                  >
                    SECURITY DEPOSIT
                  </span>
                  <strong style={{ fontSize: "16px", color: textColor }}>
                    INR {product.securityDeposit || 1000}
                  </strong>
                </div>
                <div style={{ borderLeft: `1px solid ${border}` }}></div>
                <div>
                  <span
                    style={{
                      fontSize: "11px",
                      color: subTextColor,
                      display: "block",
                    }}
                  >
                    LOCATION
                  </span>
                  <strong style={{ fontSize: "16px", color: textColor }}>
                    {product.location || "Warehouse"}
                  </strong>
                </div>
              </div>

              <label
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: textColor,
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                Select Rental Tenure Plan:
              </label>
              <div
                style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
              >
                {[
                  { m: 3, label: "3 Months (+20%)" },
                  { m: 6, label: "6 Months (Standard)" },
                  { m: 12, label: "12 Months (15% Off)" },
                ].map((item) => (
                  <button
                    key={item.m}
                    onClick={() => setTenure(item.m)}
                    style={{
                      flex: 1,
                      padding: "10px 6px",
                      borderRadius: "8px",
                      border:
                        tenure === item.m
                          ? "2px solid #F2542D"
                          : `1px solid ${border}`,
                      background:
                        tenure === item.m
                          ? "#F2542D"
                          : darkMode
                            ? "#2A2A2A"
                            : "#FFF",
                      color: tenure === item.m ? "#FFF" : textColor,
                      fontWeight: "600",
                      fontSize: "11px",
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                background: darkMode ? "#2A2A2A" : "#111111",
                color: "#FFF",
                padding: "16px 20px",
                borderRadius: "16px",
                display: "flex",
                justify: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <span style={{ fontSize: "12px", color: "#AAA" }}>
                  Monthly Rent ({tenure} Mo)
                </span>
                <div style={{ fontSize: "22px", fontWeight: "700" }}>
                  INR {currentMonthlyRent}{" "}
                  <span style={{ fontSize: "12px", fontWeight: "400" }}>
                    /mo
                  </span>
                </div>
              </div>
              <button
                onClick={handleRent}
                disabled={loading}
                style={{
                  background: "#F2542D",
                  color: "#FFF",
                  padding: "12px 24px",
                  borderRadius: "24px",
                  border: "none",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                {loading ? "Processing..." : "Confirm Rental"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
