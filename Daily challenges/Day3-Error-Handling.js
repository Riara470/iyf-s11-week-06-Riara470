// Simulate a fetch function that sometimes fails
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 50% chance user exists
      const userExists = Math.random() > 0.5;
      
      if (userExists) {
        resolve({ id: id, name: "John Doe", email: "john@email.com" });
      } else {
        // Simulate 404 error
        const error = new Error("User not found");
        error.status = 404;
        reject(error);
      }
    }, 1000); // wait 1 second
  });
}

// Our function with error handling
function getUser(id) {
  return fetchUser(id)
    .then(user => {
      console.log("User found:", user);
      return user;
    })
    .catch(error => {
      if (error.status === 404) {
        console.log("User not found. Returning default user.");
        // Return default instead of throwing
        return { id: 0, name: "Guest", email: "guest@email.com" };
      }
      // For other errors, still throw
      throw error;
    });
}

// Test it
console.log("Testing with user id 1...");
getUser(1).then(finalUser => {
  console.log("Final result:", finalUser);
});

console.log("Testing with user id 2...");
getUser(2).then(finalUser => {
  console.log("Final result:", finalUser);
});