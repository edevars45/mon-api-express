const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const articles = [
  {
    id: 1,
    title: "Réservations API",
    description: "Donnée chargée en temps réel depuis Express.",
  },
  {
    id: 2,
    title: "Paiements Stripe API",
    description: "Le statut des paiements vient du serveur.",
  },
  {
    id: 3,
    title: "Support Client API",
    description: "Gestion des tickets via Node.js.",
  },
];

app.get("/api/articles", (req, res) => {
  res.json(articles);
});

app.post("/api/articles", (req, res) => {
  const newArticle = {
    id: articles.length + 1,
    title: req.body.title,
    description: req.body.description,
  };
  articles.push(newArticle);
  res.status(201).json(newArticle);
});

app.listen(PORT, () => {
  console.log(`Serveur Express lancé sur http://localhost:${PORT}`);
});
