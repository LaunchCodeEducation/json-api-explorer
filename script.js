
const API_URL = "https://jsonplaceholder.typicode.com/posts";

const fetchButton = document.getElementById("fetchButton");
const postList = document.getElementById("postList");
const errorBox = document.getElementById("error");

const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("titleInput");
const bodyInput  = document.getElementById("bodyInput");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");

function renderPosts(posts) {
  postList.innerHTML = ""; // clear current list

  posts.slice(0, 10).forEach(p => { // keep it small
    const article = document.createElement("article");
    const h3 = document.createElement("h3");
    const pEl = document.createElement("p");

    h3.textContent = p.title;
    pEl.textContent = p.body;

    article.appendChild(h3);
    article.appendChild(pEl);
    postList.appendChild(article);
  });
}

//Fetch & display posts (GET) 
fetchButton.addEventListener("click", function () {
  errorBox.textContent = "Loading posts…";
  postList.innerHTML = "";

  fetch(API_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (json) {
      errorBox.textContent = ""; // clear loading
      renderPosts(json); // show posts
    })
    .catch(function (err) {
      errorBox.textContent = "Failed to fetch posts: " + err.message;
    });
});

//Create & send a new post (POST)
postForm.addEventListener("submit", function (e) {
  e.preventDefault();
  formError.textContent = "";
  formSuccess.textContent = "";

  const title = titleInput.value.trim();
  const body  = bodyInput.value.trim();

  if (!title || !body) {
    formError.textContent = "Please enter both a title and a body.";
    return;
  }

  formSuccess.textContent = "Submitting post…";

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ title: title, body: body, userId: 1 })
  })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      formSuccess.textContent = 'Post created (mock): ID ' + data.id + ' — "' + data.title + '"';

      // Prepend new post so the user sees it immediately
      const article = document.createElement("article");
      const h3 = document.createElement("h3");
      const pEl = document.createElement("p");
      h3.textContent = data.title;
      pEl.textContent = data.body;
      article.appendChild(h3);
      article.appendChild(pEl);
      postList.prepend(article);

      postForm.reset();
    })
    .catch(function (err) {
      formSuccess.textContent = "";
      formError.textContent = "Failed to submit post: " + err.message;
    });
});
