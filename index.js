import express from 'express';
import bodyParser from 'body-parser';
import { stat } from 'fs';
const app = express()
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');

app.use(express.static("public"))

app.use(bodyParser.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.render("home", { pageCss: "home" }); // default landing page
});

app.get('/home', (req, res) => {
    res.render("home", { pageCss: "home" }); 
});

app.get('/books', (req, res) => {
    res.render("books", { pageCss: "books" });
});

app.get('/music', (req, res) => {
    res.render("music", { pageCss: "music" });
});

app.get('/movies', (req, res) => {
    res.render("movies", { pageCss: "movies" });
});

app.get('/kdramas', (req, res) => {
    res.render("kdramas", { pageCss: "kdramas" });
});



app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})