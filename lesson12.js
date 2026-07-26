console.log("=== LESSON 12: API EXERCISES ===");

// === EXERCISE 1: FETCH DATA ===
// Use JSONPlaceholder API to get posts
async function fetchPosts() {
  console.log("\nExercise 1: Fetching posts...");
  console.log("Loading..."); // Loading state
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const posts = await response.json();
    console.log("Data loaded!");
    console.log(posts);
  } catch (error) {
    console.error("Error fetching posts:", error.message);
  }
}

// === EXERCISE 2: ERROR HANDLING ===
// Try to fetch from a bad URL
async function fetchBadData() {
  console.log("\nExercise 2: Error handling test...");
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/invalidurl');
    
    if (!response.ok) {
      throw new Error("Resource not found!");
    }
    
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Caught error:", error.message);
  }
}

// === EXERCISE 3: MULTIPLE API CALLS ===
// Fetch user and their posts using Promise.all
async function fetchUserWithPosts(userId) {
  console.log("\nExercise 3: Fetching user + posts...");
  
  try {
    const [userResponse, postsResponse] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    ]);

    if (!userResponse.ok || !postsResponse.ok) {
      throw new Error("Failed to fetch data");
    }

    const user = await userResponse.json();
    const posts = await postsResponse.json();
    
    console.log("User:", user.name);
    console.log("Number of posts:", posts.length);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// RUN ALL EXERCISES
fetchPosts();
setTimeout(fetchBadData, 1000);
setTimeout(() => fetchUserWithPosts(1), 2000);