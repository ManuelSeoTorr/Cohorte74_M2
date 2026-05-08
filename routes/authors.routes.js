const express = require("express");
const router = express.Router();

let authors = [
  { id: 1, name: "Tolkien" },
  { id: 2, name: "Borges" }
];

router.get("/", (req, res) => {
  res.status(200).json(authors);
});

router.post("/", (req, res) => {
  const name =  req.body.name
  const newAuthor = {id: authors.length + 1, name}
  authors.push(newAuthor)
});

module.exports = router;