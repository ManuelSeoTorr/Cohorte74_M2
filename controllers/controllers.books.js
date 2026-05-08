let books = [
  { id: 1, title: "1984" },
  { id: 2, title: "El Principito" }
];

const getBooks = (req, res) => {
  res.json(books);
}

const getBookbyId = (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
}

const createBook = (req, res) => {
  const { title, author } = req.body;
  const newBook = { id: books.length + 1, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
}

const updateBookbyId = (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  
  const { title, author } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  
  res.json(book);
}

const deleteBookbyId = (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  
  books.splice(index, 1);
  res.status(204).send();
}

module.exports = {
    getBooks,
    getBookbyId, 
    createBook, 
    updateBookbyId, 
    deleteBookbyId
}

