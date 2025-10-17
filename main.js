const express = require('express');
const app = express();
const port = 3000
const path = require('path');

app.use(express.static(path.join(__dirname, 'public'))); // Serves public folder

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.urlencoded({ extended: true }));

app.get("/delete/:index", (req, res) => {
  const index = parseInt(req.params.index);
  notes.splice(index, 1);
  res.redirect("/");
});

let notes = []
app.post("/add", (req, res) => {
  const { title, content } = req.body
  notes.push({ title, content })
  console.log("form Submitted")
  res.redirect("/")
})


app.get('/add', (req, res) => {
  res.render('form');
});

app.get("/", (req, res) => {
  res.render("index", { notes });
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/notes/:index", (req, res) => {
  const index = req.params.index
  const note = notes[index]
  res.render("allnotes", {note})
})

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});