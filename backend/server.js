const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5000;

// Middleware pour gérer les CORS et le parsing du JSON
app.use(cors());
app.use(bodyParser.json());

// Tableau pour stocker les tâches
let tasks = []; 

// Récupérer toutes les tâches
app.get("/tasks", (req, res) => res.json(tasks));

// Ajouter une tâche
app.post("/tasks", (req, res) => {
  const task = { id: Date.now(), ...req.body };
  tasks.push(task);
  res.json(task);
});

// Modifier une tâche
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.map(t => t.id === id ? {...t, ...req.body} : t);
  res.json({ message: "Task updated" });
});

// Supprimer une tâche
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: "Task deleted" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
