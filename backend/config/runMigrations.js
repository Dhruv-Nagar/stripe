const { pool } = require("./db");   // <-- FIXED

const usersTable = require("./migrations/usersTable");

const runMigrations = async () => {
  try {
    console.log("Running DB migrations...");

    await pool.query(usersTable);

    console.log("All tables created successfully!");
  } catch (err) {
    console.error("Migration Error:", err);
  } finally {
    await pool.end();   // <-- NOW IT WORKS
  }
};

runMigrations();
