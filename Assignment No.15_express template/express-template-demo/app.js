const express = require("express");
const app = express();
const PORT = 3000;

// Set EJS as the template engine
app.set("view engine", "ejs");

// Middleware to serve static files (optional)
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  const user = { name: "Vishval", role: "Student" };
  res.render("index", { user });
});

app.get("/about", (req, res) => {
  const info = {
    college: "D. Y. Patil College of Engineering",
    subject: "Express.js Template Demo"
  };
  res.render("about", { info });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
