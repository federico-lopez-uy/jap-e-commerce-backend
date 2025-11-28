const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const categoriesRoutes = require('./routes/categoriesRouter');
const productsRoutes = require('./routes/productsRouter');
const productRoutes = require('./routes/productRouter');

const authRoutes = require('./routes/authRoutes');
const authMiddleware = require('./middlewares/authMiddleware');

app.use('/auth', authRoutes);

app.use('/productos', authMiddleware, productsRoutes);
app.use('/producto', authMiddleware, productRoutes);
app.use('/categorias', authMiddleware, categoriesRoutes);



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend funcionando en http://localhost:${PORT}`);
});
