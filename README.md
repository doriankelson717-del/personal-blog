# Personal Blog

A client-side blog built with vanilla HTML, CSS and JavaScript.

## Pages

- `index.html` — post list
- `post.html?id=N` — single post
- `new.html` — create a post
- `edit.html?id=N` — edit a post
- `about.html` — about page

## Storage

Posts are stored in the browser's `localStorage` under the key `personal-blog-posts`.
On first visit, seed data from `posts.js` is copied into localStorage.
Clearing browser data resets the blog to the seed posts.

## Not included (by design)

This is a client-side-only demo. There is no server, no user accounts,
and no sync between devices. See the Blogging Platform API project for
the server-backed version.

## Usage

Open `index.html` in a browser. No build step required.

## Project URL

https://roadmap.sh/projects/personal-blog
