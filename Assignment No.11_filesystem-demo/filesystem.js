// filesystem.js

// Import the 'fs' (file system) module
const fs = require('fs');

// 1️⃣ Create and write to a new file
fs.writeFile('example.txt', 'Hello, this is a Node.js File System demo!', (err) => {
  if (err) throw err;
  console.log('File created and data written successfully.');

  // 2️⃣ Read the file
  fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('\nFile content:');
    console.log(data);

    // 3️⃣ Append more data to the file
    fs.appendFile('example.txt', '\nThis text is appended later.', (err) => {
      if (err) throw err;
      console.log('\nData appended successfully.');

      // 4️⃣ Read again to confirm the appended content
      fs.readFile('example.txt', 'utf8', (err, updatedData) => {
        if (err) throw err;
        console.log('\nUpdated File content:');
        console.log(updatedData);

        // 5️⃣ Delete the file
        fs.unlink('example.txt', (err) => {
          if (err) throw err;
          console.log('\nFile deleted successfully.');
        });
      });
    });
  });
});
