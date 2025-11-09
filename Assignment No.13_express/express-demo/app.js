const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory data store (simulating a small database)
let users = [];

// Serve main page
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Express.js CRUD Request & Response Demo</title>
        <style>
          body { font-family: Arial; background-color: #f0f4f8; text-align: center; padding-top: 30px; }
          h1 { color: #2c3e50; }
          input, button {
            padding: 10px;
            margin: 10px;
            font-size: 16px;
            border-radius: 5px;
            border: 1px solid #ccc;
          }
          button {
            background-color: #007BFF;
            color: white;
            cursor: pointer;
          }
          button:hover { background-color: #0056b3; }
          #output {
            margin-top: 25px;
            background-color: white;
            width: 70%;
            margin-left: auto;
            margin-right: auto;
            padding: 15px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            text-align: left;
          }
        </style>
      </head>
      <body>
        <h1>Express.js Request & Response Demonstration</h1>
        <p>Perform GET, POST, PUT, DELETE requests with input.</p>

        <!-- POST: Add a user -->
        <h3>Add User (POST)</h3>
        <input type="text" id="addName" placeholder="Enter name to add">
        <button onclick="sendPost()">Add User</button><br>

        <!-- GET: View all users -->
        <h3>View Users (GET)</h3>
        <button onclick="sendGet()">Get All Users</button><br>

        <!-- PUT: Update a user -->
        <h3>Update User (PUT)</h3>
        <input type="text" id="oldName" placeholder="Old name">
        <input type="text" id="newName" placeholder="New name">
        <button onclick="sendPut()">Update User</button><br>

        <!-- DELETE: Remove a user -->
        <h3>Delete User (DELETE)</h3>
        <input type="text" id="deleteName" placeholder="Name to delete">
        <button onclick="sendDelete()">Delete User</button>

        <!-- Output -->
        <div id="output"><b>Response will appear here...</b></div>

        <script>
          function display(msg) {
            document.getElementById('output').innerHTML = msg;
          }

          // POST request - Add user
          function sendPost() {
            const name = document.getElementById('addName').value;
            fetch('/add-user', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name })
            })
            .then(res => res.text())
            .then(display);
          }

          // GET request - View all users
          function sendGet() {
            fetch('/get-users')
              .then(res => res.text())
              .then(display);
          }

          // PUT request - Update user
          function sendPut() {
            const oldName = document.getElementById('oldName').value;
            const newName = document.getElementById('newName').value;
            fetch('/update-user', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ oldName, newName })
            })
            .then(res => res.text())
            .then(display);
          }

          // DELETE request - Delete user
          function sendDelete() {
            const name = document.getElementById('deleteName').value;
            fetch('/delete-user', {
              method: 'DELETE',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name })
            })
            .then(res => res.text())
            .then(display);
          }
        </script>
      </body>
    </html>
  `);
});

// POST - Add user
app.post('/add-user', (req, res) => {
  const { name } = req.body;
  if (!name) return res.send('⚠️ Please provide a name.');
  users.push(name);
  res.send(`✅ User <b>${name}</b> added successfully!`);
});

// GET - Get all users
app.get('/get-users', (req, res) => {
  if (users.length === 0) {
    res.send('⚠️ No users found.');
  } else {
    res.send(`<h3>✅ List of Users:</h3><ul>${users.map(u => `<li>${u}</li>`).join('')}</ul>`);
  }
});

// PUT - Update user
app.put('/update-user', (req, res) => {
  const { oldName, newName } = req.body;
  const index = users.indexOf(oldName);
  if (index === -1) return res.send(`❌ User <b>${oldName}</b> not found.`);
  users[index] = newName;
  res.send(`✅ Updated user <b>${oldName}</b> to <b>${newName}</b>.`);
});

// DELETE - Delete user
app.delete('/delete-user', (req, res) => {
  const { name } = req.body;
  const index = users.indexOf(name);
  if (index === -1) return res.send(`❌ User <b>${name}</b> not found.`);
  users.splice(index, 1);
  res.send(`🗑️ User <b>${name}</b> deleted successfully.`);
});

// Start the server
app.listen(3000, () => {
  console.log('🚀 Express server running at http://localhost:3000');
});
