import { useEffect, useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="page products-page">
      <div className="toolbar">
        <h1>Products</h1>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => navigate("/add-product")}>
            Add Product
          </button>
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="products-grid">
        {products.map((p) => {
          const productId = p._id || p.id;
          return (
          <div className="card product-card" key={productId}>
            <h3>{p.name}</h3>
            <div className="actions">
              <button className="btn" onClick={() => navigate(`/edit-product/${productId}`)}>
                Edit
              </button>
              <button className="btn btn-danger" onClick={() => deleteProduct(productId)}>
                Delete
              </button>
            </div>
          </div>
        );
        })}
      </div>

      {products.length === 0 && <p className="muted">No products yet. Add your first one.</p>}
    </div>
  );
};

export default Products;