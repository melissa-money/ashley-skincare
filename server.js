const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // Route to serve index.html
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf-8'));
  } else if (req.url === '/blog' || req.url === '/blog/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(fs.readFileSync(path.join(__dirname, 'public', 'blog.html'), 'utf-8'));
  } else if (req.url.startsWith('/blog/')) {
    // Dynamic blog post pages
    const postSlug = req.url.replace('/blog/', '').replace('/', '');
    const blogPath = path.join(__dirname, 'public', 'blogs', `${postSlug}.html`);

    if (fs.existsSync(blogPath)) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(fs.readFileSync(blogPath, 'utf-8'));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - Blog Post Not Found</h1>');
    }
  } else if (req.url === '/style.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(fs.readFileSync(path.join(__dirname, 'public', 'style.css'), 'utf-8'));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 - Page Not Found</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
