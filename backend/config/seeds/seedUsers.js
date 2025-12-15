const bcrypt = require("bcryptjs");

const seedUsers = async (pool) => {
  const hashedPassword = await bcrypt.hash("Test@123", 10);

  const query = `
    INSERT INTO users (name, email, password)
    VALUES ($1, $2, $3)
    ON CONFLICT (email) DO NOTHING;
  `;

  await pool.query(query, [
    "Dhruv Nagar",
    "dhruv.nagar@gmail.com",
    hashedPassword,
  ]);
};

module.exports = seedUsers;
