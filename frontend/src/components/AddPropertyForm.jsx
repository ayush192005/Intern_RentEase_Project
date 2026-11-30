
import { useRef, useState } from "react";
import api from "../services/api";

const AddPropertyForm = ({ isOpen, onClose, onPropertyAdded, darkMode }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("furniture");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState("");

  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setImageError("Please select a JPG, PNG, or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError("Image size must be less than 2 MB.");
      e.target.value = "";
      return;
    }

    setImageError("");

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.onerror = () => {
      setImageError("Could not read the selected image.");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image.trim()) {
      setImageError("Please upload an image or enter an image URL.");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/api/properties/add",
        {
          title,
          description,
          price: Number(price),
          securityDeposit: Number(securityDeposit) || 1000,
          category,
          location,
          image,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product listed successfully in catalog.");

      setTitle("");
      setCategory("furniture");
      setDescription("");
      setPrice("");
      setSecurityDeposit("");
      setLocation("");
      setImage("");
      setImageError("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      onClose?.();
      onPropertyAdded?.();
    } catch (err) {
      console.error("Add product error:", err);

      alert(
        err.response?.data?.message ||
        "Failed to add product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const bg = darkMode ? "#1E1E1E" : "#FFFFFF";
  const textColor = darkMode ? "#F5F5F5" : "#111111";
  const subTextColor = darkMode ? "#AAAAAA" : "#666666";
  const inputBg = darkMode ? "#2A2A2A" : "#FAFAFA";
  const border = darkMode ? "#444444" : "#EAEAEA";

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: `1px solid ${border}`,
    background: inputBg,
    color: textColor,
    fontSize: "13px",
    boxSizing: "border-box",
    outline: "none",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "15px",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          background: bg,
          color: textColor,
          borderRadius: "20px",
          padding: "28px",
          width: "100%",
          maxWidth: "440px",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          border: `1px solid ${border}`,
          position: "relative",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            border: "none",
            background: darkMode ? "#333" : "#F0F0F0",
            color: textColor,
            borderRadius: "50%",
            width: "28px",
            height: "28px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          X
        </button>

        <h3 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: "700" }}>
          List Product for Rent
        </h3>

        <p style={{ margin: "0 0 16px", fontSize: "12px", color: subTextColor }}>
          Add item details to make it available in the catalog.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <input
            placeholder="Product Title (e.g. Queen Size Wooden Bed)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={inputStyle}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={inputStyle}
          >
            <option value="furniture">Furniture</option>
            <option value="appliance">Appliance</option>
            <option value="bed">Beds</option>
            <option value="sofa">Sofas</option>
            <option value="table">Tables</option>
            <option value="fridge">Fridges</option>
            <option value="washing machine">Washing Machines</option>
            <option value="tv">Smart TVs</option>
          </select>

          <div style={{ display: "flex", gap: "10px" }}>
            <input
              placeholder="Monthly Rent (₹)"
              type="number"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={inputStyle}
            />

            <input
              placeholder="Deposit (₹)"
              type="number"
              min="0"
              value={securityDeposit}
              onChange={(e) => setSecurityDeposit(e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          <input
            placeholder="City / Location (e.g. Mumbai)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            style={inputStyle}
          />

          {/* Device Image Upload */}
          <div
            style={{
              border: `1px dashed ${border}`,
              borderRadius: "10px",
              padding: "14px",
            }}
          >
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "700",
                marginBottom: "10px",
              }}
            >
              Upload Product Image
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageUpload}
              style={{
                width: "100%",
                fontSize: "12px",
                color: textColor,
              }}
            />

            <p
              style={{
                fontSize: "11px",
                color: subTextColor,
                margin: "8px 0 0",
              }}
            >
              JPG, PNG or WEBP · Maximum 2 MB
            </p>

            {image && (
              <div style={{ marginTop: "12px", position: "relative" }}>
                <img
                  src={image}
                  alt="Product preview"
                  style={{
                    width: "100%",
                    height: "160px",
                    objectFit: "contain",
                    borderRadius: "8px",
                    background: darkMode ? "#111" : "#F5F5F5",
                  }}
                />

                <button
                  type="button"
                  onClick={() => {
                    setImage("");
                    setImageError("");
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  style={{
                    marginTop: "8px",
                    padding: "6px 12px",
                    border: "none",
                    borderRadius: "6px",
                    background: "#dc2626",
                    color: "white",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Remove Image
                </button>
              </div>
            )}

            {imageError && (
              <p style={{ color: "#ef4444", fontSize: "12px", margin: "8px 0 0" }}>
                {imageError}
              </p>
            )}
          </div>

          <div style={{ textAlign: "center", color: subTextColor, fontSize: "12px" }}>
            OR enter an image URL
          </div>

          <input
            placeholder="Image URL (Unsplash Link)"
            value={image.startsWith("data:image/") ? "" : image}
            onChange={(e) => {
              setImage(e.target.value);
              setImageError("");
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            }}
            style={inputStyle}
          />

          <textarea
            placeholder="Product Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              ...inputStyle,
              height: "70px",
              resize: "vertical",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: loading ? "#999" : "#F2542D",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "14px",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "6px",
            }}
          >
            {loading ? "Publishing..." : "Publish Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPropertyForm;
