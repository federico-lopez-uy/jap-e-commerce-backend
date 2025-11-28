const path = require('path');
const fs = require('fs');

exports.getProductsByCategory = (req, res) => {
  const { catID } = req.params;

  const filePath = path.join(__dirname, `../data/cats_products/${catID}.json`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Categoría no encontrada" });
  }

  res.sendFile(filePath);
};
