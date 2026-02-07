import http from "http";

const server = http.createServer((request, response) => {
  response.writeHead(200);
  response.end("Image built via Github Actions and pushed to Docker Hub");
});

server.listen(5000, () => {
  console.log("Server is running in port 5000!");
});
