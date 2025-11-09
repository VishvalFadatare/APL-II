// callback.js

// Function that takes another function as a callback
function fetchData(callback) {
  console.log("Fetching data...");

  // Simulate a delay (like a database or API call)
  setTimeout(() => {
    const data = { id: 1, name: "Vishval", role: "Developer" };
    console.log("Data fetched successfully!");
    
    // Call the callback function and pass the data
    callback(data);
  }, 2000);
}

// Function to display the fetched data
function displayData(data) {
  console.log("Displaying data:");
  console.log(data);
}

// Main program
console.log("Program started...");
fetchData(displayData);
console.log("Program continues executing...");
