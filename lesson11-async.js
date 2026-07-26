console.log("=== 1. CALLBACKS ===");

function getUserData(id, callback) {
  console.log("Fetching user...");
  setTimeout(() => {
    const user = { id: id, name: "Jane Doe" };
    callback(user);
  }, 2000);
}

getUserData(1, (user) => {
  console.log("Callback result:", user);
});


console.log("\n=== 2. PROMISE CHAINING ===");

function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data loaded"), 1000);
  });
}

function processData(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data + " and processed"), 1000);
  });
}

fetchData()
  .then((data) => {
    console.log("First then:", data);
    return processData(data);
  })
  .then((processedData) => {
    console.log("Second then:", processedData);
  })
  .catch((error) => console.log("Error:", error));


console.log("\n=== 3. ASYNC/AWAIT ===");

async function getData() {
  try {
    const data = await fetchData();
    console.log("Await 1:", data);
    const processedData = await processData(data);
    console.log("Await 2:", processedData);
  } catch (error) {
    console.log("Error:", error);
  }
}

getData();