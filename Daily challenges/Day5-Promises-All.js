function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const userExists = Math.random() > 0.5;
      if (userExists) {
        resolve({ id: id, name: `User ${id}`, email: `user${id}@email.com` });
      } else {
        const error = new Error(`User ${id} not found`);
        error.status = 404;
        reject(error);
      }
    }, 1000);
  });
}

async function fetchAllUsers() {
  console.log("Fetching 3 users with allSettled...");
  
  const results = await Promise.allSettled([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3)
  ]);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`User ${index + 1} Success:`, result.value);
    } else {
      console.log(`User ${index + 1} Failed:`, result.reason.message);
    }
  });
}

fetchAllUsers();