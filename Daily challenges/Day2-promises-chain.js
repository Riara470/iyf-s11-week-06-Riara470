// Reuse the delay function from Day 1
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 3 functions with random delay
function task1() {
  const ms = Math.floor(Math.random() * 1000) + 500; // 500ms - 1500ms
  console.log(`Task 1 starting, will take ${ms}ms`);
  return delay(ms).then(() => "Task 1 done");
}

function task2() {
  const ms = Math.floor(Math.random() * 1000) + 500;
  console.log(`Task 2 starting, will take ${ms}ms`);
  return delay(ms).then(() => "Task 2 done");
}

function task3() {
  const ms = Math.floor(Math.random() * 1000) + 500;
  console.log(`Task 3 starting, will take ${ms}ms`);
  return delay(ms).then(() => "Task 3 done");
}

// Chain them and time it
console.time("Total Time"); // start timer

task1()
  .then(result1 => {
    console.log(result1);
    return task2();
  })
  .then(result2 => {
    console.log(result2);
    return task3();
  })
  .then(result3 => {
    console.log(result3);
    console.timeEnd("Total Time"); // end timer and print total
  })
  .catch(error => console.error(error));