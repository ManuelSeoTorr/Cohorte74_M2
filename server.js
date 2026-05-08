const express = require("express");
const booksRouter = require("./routes/books.routes");
const authorsRouter = require("./routes/authors.routes")
const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/books", booksRouter)
app.use("/authors",authorsRouter)
app.get("/health", (req, res) => {
  res.status(200).json({ 
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});