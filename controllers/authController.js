const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

exports.register = (req, res) => {
  const { email, password } = req.body;

  const usersPath = path.join(__dirname, '../data/usuarios.json');
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

  // evitar registros duplicados
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: "El email ya está registrado" });
  }

  // encriptar la contraseña
  const hashedPassword = bcrypt.hashSync(password, 10);

  // crear usuario nuevo
  const newUser = {
    id: Date.now(),
    email,
    password: hashedPassword,
  };

  users.push(newUser);

  // guardar en el JSON
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  res.json({ message: "Usuario registrado correctamente", user: newUser });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  const usersPath = path.join(__dirname, '../data/usuarios.json');
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'));

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ error: "Usuario no encontrado" });
  }

  const passwordIsValid = bcrypt.compareSync(password, user.password);

  if (!passwordIsValid) {
    return res.status(401).json({ error: "Contraseña incorrecta" });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn }
  );

  res.json({
    message: "Login exitoso",
    token,
    user: {
      id: user.id,
      email: user.email,
    }
  });
};
