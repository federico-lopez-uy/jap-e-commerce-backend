const path = require('path');

exports.getCategories = (req, res) => {
  const filePath = path.join(__dirname, '../data/cats/cat.json');
  res.sendFile(filePath);
};