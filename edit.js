const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const post = getPost(id);

if (!post) {
    document.querySelector("main").innerHTML =
        "<p>Post not found. <a href='index.html'>Back to home</a></p>";
} else {
    // Pre-fill the form
    document.getElementById("title").value = post.title;
    document.getElementById("date").value = post.date;
    document.getElementById("excerpt").value = post.excerpt;
    document.getElementById("content").value = post.content.join("\n");

    document.getElementById("post-form").addEventListener("submit", (event) => {
        event.preventDefault();

        const changes = {
            title: document.getElementById("title").value.trim(),
            date: document.getElementById("date").value,
            excerpt: document.getElementById("excerpt").value.trim(),
            content: document.getElementById("content").value
                .split("\n")
                .map(line => line.trim())
                .filter(line => line.length > 0),
        };

        updatePost(id, changes);
        window.location.href = "post.html?id=" + id;
    });
}