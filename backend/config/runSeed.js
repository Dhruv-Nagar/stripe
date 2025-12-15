const { pool } = require("./db");
const seedUsers = require("./seeds/seedUsers");

const runSeed = async () => {
  try {
    console.log("Running seed scripts...");

    await seedUsers(pool);

    console.log("Seed data inserted successfully!");
  } catch (err) {
    console.error("Seed Error:", err);
  } finally {
    await pool.end();
  }
};

runSeed();
