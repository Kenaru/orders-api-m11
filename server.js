const http = require("http");

const commandes = [{ id: 1, client: "Jeanne Dupont", total: 42 }];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.url === "/health") return res.end(JSON.stringify({ status: "ok" }));
  if (req.url === "/orders") return res.end(JSON.stringify(commandes));
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "not found" }));
});

server.listen(3000, () => console.log("orders-api écoute sur le port 3000"));
