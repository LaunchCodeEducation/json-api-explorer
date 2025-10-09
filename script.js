// so much empty

const fetchButton = document.getElementById("fetchButton");
const postList = document.getElementById("postList");
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");
const formSuccess = document.getElementById("formSuccess");

// Fetch posts
fetchButton.addEventListener("click", () => {
  postList.innerHTML = "Loading...";

  fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(data => {
      postList.innerHTML = ""; // Clear
      data.forEach(post => {
        postList.innerHTML += `<h3>${post.title}</h3><p>${post.body}</p><hr>`;
      });
    })
    .catch(() => {
      postList.innerHTML = "Error loading posts.";
    });
});

// Submit new post
postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value;
  const body = bodyInput.value;

  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({ title, body, userId: 1 }),
    headers: { "Content-Type": "application/json" }
  })
    .then(res => res.json())
    .then(data => {
      formSuccess.textContent = "Post submitted! ID: " + data.id;
      postForm.reset();
    })
    .catch(() => {
      formSuccess.textContent = "Error submitting post.";
    });
});

