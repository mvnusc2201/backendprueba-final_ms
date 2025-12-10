const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

let cafes = [
  { id: 1, nombre: "Latte" },
  { id: 2, nombre: "Capuccino" }
];

app.get("/cafes", (req, res) => {
  res.status(200).json(cafes);
});

app.delete("/cafes/:id", (req, res) => {
  const { id } = req.params;
  const index = cafes.findIndex((cafe) => cafe.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Café no encontrado" });
  }

  cafes.splice(index, 1);
  res.status(200).json({ message: "Café eliminado" });
});

app.post("/cafes", (req, res) => {
  const nuevoCafe = req.body;
  cafes.push(nuevoCafe);
  res.status(201).json(cafes);
});

app.put("/cafes/:id", (req, res) => {
  const { id } = req.params;
  const cafe = req.body;

  if (id != cafe.id) {
    return res
      .status(400)
      .json({ message: "ID de parámetro difiere del payload" });
  }

  const index = cafes.findIndex((c) => c.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Café no existe" });
  }

  cafes[index] = cafe;
  res.status(200).json(cafe);
});

module.exports = app;

if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => {
    console.log("Servidor escuchando en puerto 3000");
  });
}
