//  SERVER SETUP
// --------------------------------------------------------------------

// External modules
require("dotenv").config(); // Load environment variables
const express = require("express"); // Express framework
// const startJobs = require("./jobs/index-jobs");

// Internal modules
const db = require("./config/config"); // Database connection

// Routers
const userRouter = require("./router/user-router"); // User-related routes
const orderRouter = require("./router/order-router"); // Order-related routes

// Initialize Express app
const app = express();
const PORT = process.env.PORT;

//  DATABASE CONNECTION
db.sequelize
  .authenticate()
  .then(() => console.log("Database Connected successfully"))
  .catch(() => console.log("Database not Connected"));

//  MIDDLEWARES
app.use(express.json()); // Parse JSON request body
app.use(express.static("public")); // Serve static files


//  ROUTES
app.use("/users", userRouter); // User-related routes (signup, login, profile)
//  ROUTES
app.use("/orders", orderRouter); // Order-related routes (placement)


//  START SERVER
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
