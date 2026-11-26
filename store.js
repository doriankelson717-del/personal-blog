const STORAGE_KEY = "personal-blog-posts";

function getPosts() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
        // First visit ever — seed from posts.js and save
        localStorage.setItem(STORAGE_KEY, JSON.stringify(POSTS));
        return [...POSTS];
    }
    return JSON.parse(raw);
}

function savePosts(posts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function getPost(id) {
    return getPosts().find(p => p.id === id);
}

function createPost(post) {
    const posts = getPosts();
    posts.push(post);
    savePosts(posts);
}

function updatePost(id, changes) {
    const posts = getPosts();
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return false;
    posts[index] = { ...posts[index], ...changes };
    savePosts(posts);
    return true;
}

function deletePost(id) {
    const posts = getPosts().filter(p => p.id !== id);
    savePosts(posts);
}