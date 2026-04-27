const products = [
  { _id: "1", name: "Product 1" },
  { _id: "2", name: "Product 2" },
];

const getAllProducts = (req, res) => {
  res.status(200).json(products);
};

const getProductById = (req, res) => {
  const id = req.params.id;
  const product = products.find((item) => item._id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.status(200).json(product);
};

const createProduct = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const newProduct = {
    _id: String(Date.now()),
    name,
  };

  products.push(newProduct);
  return res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  const productIndex = products.findIndex((item) => item._id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products[productIndex] = {
    ...products[productIndex],
    name: name ?? products[productIndex].name,
  };

  return res.status(200).json(products[productIndex]);
};

const deleteProduct = (req, res) => {
  const id = req.params.id;
  const productIndex = products.findIndex((item) => item._id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];
  return res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct,
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
