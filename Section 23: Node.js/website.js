// simple website using only node
import http from "http";
import url from "url";

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (parsedUrl.pathname === "/" && req.method === "GET") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<h1>Welcome to the homepage!</h1>");
  } else if (parsedUrl.pathname === "/about" && req.method === "GET") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<h1>About us</h1>");
  } else {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<h1>Welcome to the homepage!</h1>");
  }
});

server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000/");
});
