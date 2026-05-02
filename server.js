const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const FILE = "data.json";

const readData = () => {
  return JSON.parse(fs.readFileSync(FILE));
};


const writeData = (data) => {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
};


app.get("/items", (req, res) => {
  res.json(readData());
});


app.post("/items", (req, res) => {
  const data = readData();

  const newItem = {
    id: Date.now(),
    ...req.body
  };

  data.push(newItem);
  writeData(data);

  res.status(201).json(newItem);
});

app.delete("/items/:id", (req, res) => {
  let data = readData();

  const newData = data.filter(i => i.id != req.params.id);

  writeData(newData);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});