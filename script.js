//retirving posts
const postList = document.getElementById("postList");
const statusMessage = document.getElementById('error');
statusMessage.textContent = 'Loading...';
async function fetchPost() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');// Wait for the promise to resolve
    if (!response.ok) throw new Error('Network resonse was not good');
    const post = await response.json();// wait for Json parsing
    postList.innerHTML = '';
    post.forEach(post => {
      const postItem = document.createElement('div');
      postItem.innerHTML = `<h3>${post.title}</h3>
                            <p>${post.body}</p>`;
      postList.appendChild(postItem);
    });
    statusMessage.textContent = '';
  }
catch (error) {
  statusMessage.textContent = 'Error loading posts.';
  postList.innerHTML = "Error loading post: ${error.message}" //handle error
}
}
fetchPost();

//create post and submit
document.getElementById('postForm').addEventListener('submit',async function (e){
    e.preventDefault();
    const title = document.getElementById('titleInput').value;
    const body = document.getElementById('bodyInput').value;
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({title,body})
                                                                                 });
        const result = await response.json();
        formSuccess.textContent = `Post submitted. ID: ${result.id}`;
    }catch (error) {
        formError.textContent = 'Error submitting post';
        console.log('Post error:',error);
        }
});
//delete a post
async function deletePost(id) {
  try {
    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: 'DELETE',
    });
    alert(`Post ${id} deleted (mocked).`);
    fetchPosts(); // Refresh list
  } catch (error) {
    console.error('Delete error:', error);
  }
}
