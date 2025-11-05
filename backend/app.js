import fs from "node:fs/promises";
import express from "express";

const app = express();

function getTodayDate() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function getTomorrowDate() {
  const today = new Date();
  today.setHours(0, 0, 0, 0); 
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return tomorrow;
}

let tasksData = [];

// učitavanje JSON fajla i override datuma
async function loadTasks() {
  const fileContent = await fs.readFile("./data/tasks.json", "utf-8");
  const tasks = JSON.parse(fileContent);

  // override dueDate: pola danas, pola sutra
  tasksData = tasks.map((task, index) => {
    const due = index % 2 === 0 ? getTodayDate() : getTomorrowDate();
    return { ...task, dueDate: due };
  });
}

app.get("/tasks", async (req, res) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
 // return res.status(500).json();
  res.json({ tasks: tasksData });
});

// učitaj taskove i startaj server
loadTasks().then(() => {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
});
