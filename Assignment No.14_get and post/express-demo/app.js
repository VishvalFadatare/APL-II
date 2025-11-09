const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

// Serve the HTML file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// GET request route
app.get("/getData", (req, res) => {
  res.send("<h2>GET Request received ✅</h2><p>This is a response from the server using the GET method.</p>");
});

// POST request route
app.post("/postData", (req, res) => {
  const name = req.body.name || "Guest";
  res.send(`<h2>POST Request received ✅</h2><p>Hello, ${name}! Your data has been processed successfully.</p>`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
