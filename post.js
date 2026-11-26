const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const container = document.getElementById("post");

const post = getPost(id);

if (!post) {
    container.innerHTML = "<p>Post not found. <a href='index.html'>Back to home</a></p>";
} else {
    document.title = post.title + " — My Blog";
    container.innerHTML = `
    <h1>${post.title}</h1>
    <p style="color:#888;font-size:14px;margin-bottom:24px;">${post.date}</p>
    ${post.content.map(p => `<p style="margin-bottom:16px;">${p}</p>`).join("")}

    <div class="post-actions">
      <a href="edit.html?id=${post.id}" class="btn-edit">Edit</a>
      <button id="delete-btn" class="btn-delete">Delete</button>
    </div>

    <p style="margin-top:32px;"><a href="index.html">← Back to all posts</a></p>
  `;
}

const deleteBtn = document.getElementById("delete-btn");
if (deleteBtn) {
  deleteBtn.addEventListener("click", () => {
    const confirmed = confirm("Delete this post? This can't be undone.");
    if (!confirmed) return;
    deletePost(post.id);
    window.location.href = "index.html";
  });
}