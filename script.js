
const postListDiv = document.getElementById("postList");
const fetchButton = document.getElementById("fetchButton");
const unorderedList = document.getElementById("unorderedList");
const loadingMessage = document.getElementById("loadingMessage");


function fetchPost() {

loadingMessage.style.display = "block"; //set timer when showing a “Loading…” message while the fetch is in progress
setTimeout(() => {


//Fetch and Display post
fetch("https://jsonplaceholder.typicode.com/posts").then(response => {
    return response.json();}) //convert the response to JSON
    .then(data => {
    console.log(data);


data.forEach((item) => {
let newSpanTitle = document.createElement("span");
let newSpanBody = document.createElement("span");
let newLiElements = document.createElement("li");
newSpanTitle.textContent = item.title;
newSpanBody.textContent = item.body;
newLiElements.appendChild(newSpanTitle);
newLiElements.appendChild(newSpanBody);
unorderedList.appendChild(newLiElements);
});
});

loadingMessage.style.display = "none";
}, 5000);
}


fetchButton.addEventListener("click", () => {  //Added 'click' event for 'Fetch Posts' button
fetchPost();
});

postForm.addEventListener("submit", async (event) => { //Added 'submit' event for 'Submit Post' buton
event.preventDefault();
const formData = new FormData(postForm);
const postData = Object.fromEntries(formData.entries());

//Use fetch() with the POST method to send the data as JSON to the API
//Added 'await' to pause the execution of an 'async' function until a promise is settled
const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(postData)
})
const results = await response.json(); //Display an error message if the fetch fails
if (response.ok) {

console.log(response.ok);
}
else
{postListDiv.innerHTML = `<p>Error with fetch operation</p>`}

postForm.reset();
});