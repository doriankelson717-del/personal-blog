const form = document.getElementById("post-form");

form.addEventListener("submit", (event) => {
    event.preventDefault();   // stop normal form submit (which would reload the page)

    const title = document.getElementById("title").value.trim();
    const date = document.getElementById("date").value;
    const excerpt = document.getElementById("excerpt").value.trim();
    const contentRaw = document.getElementById("content").value;

    // Split textarea into paragraphs (one per line, ignore blanks)
    const content = contentRaw
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0);

    const post = {
        id: Date.now(),   // see tricky note below
        title,
        date,
        excerpt,
        content,
    };

    createPost(post);
    window.location.href = "index.html";
});