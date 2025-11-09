// events.js

// Import the 'events' module
const EventEmitter = require('events');

// Create an event emitter object
const myEmitter = new EventEmitter();

// Register an event listener
myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js events demonstration.`);
});

// Register another event
myEmitter.on('bye', (name) => {
  console.log(`Goodbye, ${name}! See you next time.`);
});

// Emit (trigger) the events
console.log("Emitting events now...\n");

myEmitter.emit('greet', 'Vishval');
myEmitter.emit('bye', 'Vishval');
