// Simulate fetching a user
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const userExists = Math.random() > 0.5;
      if (userExists) {
        resolve({ id: id, name: "John Doe", email: "john@email.com" });
      } else {
        const error = new Error("User not found");
        error.status = 404;
        reject(error);
      }
    }, 1000);
  });
}

// Rewrite with async/await
async function getUser(id) {
  try {
    console.log(`Testing with user id ${id}...`);
    const user = await fetchUser(id); // wait for promise
    console.log("User found:", user);
    return user;
  } catch (error) {
    if (error.status === 404) {
      console.log("User not found. Returning default user.");
      const defaultUser = { id: 0, name: "Guest", email: "guest@email.com" };
      return defaultUser;
    } else {
      throw error; // re-throw other errors
    }
  } finally {
    console.log("Request finished\n");
  }
}

// Test it
async function run() {
  const result1 = await getUser(1);
  console.log("Final result:", result1);

  const result2 = await getUser(2);
  console.log("Final result:", result2);
}

run();