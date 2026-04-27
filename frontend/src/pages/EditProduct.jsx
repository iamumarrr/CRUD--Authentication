import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/products").then((res) => {
      const product = res.data.find((p) => p._id === id);
      if (product) {
        setName(product.name);
      }
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/products/${id}`, { name });
    navigate("/products");
  };

  return (
    <div className="page auth-page">
      <div className="card">
        <h1>Edit Product</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
            required
          />
          <button className="btn btn-primary">Update</button>
          <button type="button" className="btn" onClick={() => navigate("/products")}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;