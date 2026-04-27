import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/products", { name, price: 0 });
    navigate("/products");
  };

  return (
    <div className="page auth-page">
      <div className="card">
        <h1>Add Product</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
            required
          />
          <button className="btn btn-primary">Add</button>
          <button type="button" className="btn" onClick={() => navigate("/products")}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;