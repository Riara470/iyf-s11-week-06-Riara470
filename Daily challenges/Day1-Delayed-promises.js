function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
  console.log("Starting...");
  await delay(2000); // wait 2 seconds
  console.log("This prints after 2 seconds");
}

run();