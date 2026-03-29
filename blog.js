const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let blogPosts = [];
let idCounter = 1;

// Function to show the menu
function showMenu() {
  console.log("\n=== SIMPLE BLOG CLI ===");
  console.log("1. Create Post");
  console.log("2. View Posts");
  console.log("3. Delete Post");
  console.log("4. Exit");
}

// Function to create a new post
function createPost() {
  rl.question("Enter title: ", (title) => {
    rl.question("Enter content: ", (content) => {
      const post = {
        id: idCounter++,
        title,
        content,
      };
      blogPosts.push(post);
      console.log("post Created 💯");
      main();
    });
  });
}

// Function to view all posts
function viewPosts() {
  if (blogPosts.length === 0) {
    console.log("No posts available!");
  } else {
    console.log("\n All posts:");
    blogPosts.forEach((post) => {
      console.log(`\nID: ${post.id}`);
      console.log(`Title: ${post.title}`);
      console.log(`Content: ${post.content}`);
    });
  }
  main();
}

// Function to deale a post by ID
function deletePost(){
  rl.question("Entet post ID to delete: ", (id) => {
    const index = blogPosts.findIndex( p => p.id == id);

    if (index !== -1) {
      blogPosts.splice(index, 1);
      console.log("Post deleted!");
    } else {
      console.log("Post not found!");
    }
    main();
  });
}

// Main Loop fuction
function main() {
  showMenu();
  rl.question("Choose an option: ", (choice) => {
    switch (choice) {
      case "1":
        createPost();
        break;
      case "2":
        viewPosts();
        break;
      case "3":
        deletePost();
        break;
      case "4":
        console.log("Goodbye 👋😊");
        rl.close();
        break;
      default:
        console.log("Invalid choice ❌");
        main();
    }
  });
}

// Run the app
main();



