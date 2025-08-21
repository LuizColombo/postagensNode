// Definição das constantes e importações necessárias
const express = require("express");
const { engine } = require("express-handlebars");
const app = express();
const port = 8081;
const bodyParser = require("body-parser");
const Post = require("./models/Post");

//----------------------------------------------------------------------------------------------------//
//Configure Handlebars as the template engine
app.engine("handlebars", engine({ defaultLayout: "main" }));
app.set("view engine", "handlebars");
app.set("views", "./views"); // garante que a pasta das views seja usada

//----------------------------------------------------------------------------------------------------//
//Configure body-parser to handle form submissions
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//----------------------------------------------------------------------------------------------------//
// Serve Bootstrap's CSS and JS from node_modules


//----------------------------------------------------------------------------------------------------//
//Rotas GET
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/home", (req, res) => {
  res.render("home");
});

app.get("/cad", (req, res) => {
  res.render("cadastros");
});

app.get("/postagens", (req, res) => {
  Post.findAll({order: [['id', 'desc']]}).then((posts) => {
    res.render("postagensList", { posts: posts.map(post => post.toJSON()) });
  });
});

app.get("/deletar/:id", (req, res) => {
  Post.destroy({ where: { 'id': req.params.id } })
    .then(() => {
      res.redirect("/postagens");
    })
    .catch((error) => {
      res.status(500).send("Erro ao deletar postagem: " + error.message);
    });
});


//----------------------------------------------------------------------------------------------------//
//Rotas POST
app.post("/add", (req, res) => {
  Post.create({
    titulo: req.body.titulo,
    conteudo: req.body.conteudo,
  })
    .then(() => {
      res.redirect("/postagens");
    })
    .catch((error) => {
      res.status(500).send("Erro ao criar postagem: " + error.message);
    });
});

//----------------------------------------------------------------------------------------------------//
// Deixa o servidor escutando na porta definida
app.listen(port, function(){
    console.log(`Server is running on http://localhost:${port}`);
});