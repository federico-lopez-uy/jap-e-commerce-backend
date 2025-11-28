const path = require('path');
const fs = require('fs');

exports.getProductById = (req, res) => {
  const { productId } = req.params;

  const filePath = path.join(__dirname, `../data/products/${productId}.json`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  res.sendFile(filePath);
};


exports.getCommentsByProductId = (req, res) => {
  const { productId } = req.params;

  const filePath = path.join(__dirname, `../data/products_comments/${productId}.json`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Comentarios no encontrados" });
  }

  res.sendFile(filePath);
};