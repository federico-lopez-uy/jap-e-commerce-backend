const bcrypt = require('bcryptjs');

function hashPassword(plainTextPassword) {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(plainTextPassword, salt);
}

module.exports = { hashPassword };
