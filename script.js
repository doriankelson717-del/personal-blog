const listEl = document.getElementById("post-list");

function renderList() {
    const posts = getPosts();
    // Sort newest first (works because dates are ISO format)
    const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

    listEl.innerHTML = sorted.map(post => `
    <article class="post-card">
      <h2><a href="post.html?id=${post.id}">${post.title}</a></h2>
      <time>${post.date}</time>
      <p>${post.excerpt}</p>
      <a href="post.html?id=${post.id}" class="read-more">Read more →</a>
    </article>
  `).join("");
}

renderList();