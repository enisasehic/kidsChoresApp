import fs from "node:fs/promises";
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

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
 //console.log("Tasks loaded:", tasks.length);
  // override dueDate: pola danas, pola sutra
  tasksData = tasks.map((task, index) => {
    const due = index % 2 === 0 ? getTodayDate() : getTomorrowDate();
    return { ...task, dueDate: due };
  });
}

app.get("/tasks", async (req, res) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
 //return res.status(500).json();
  res.json({ tasks: tasksData });
});

// učitaj taskove i startaj server
// loadTasks().then(() => {
//   app.listen(3000, () => {
//     console.log("Server running on http://localhost:3000");
//   });
// });
const PORT = process.env.PORT || 3000;

// učitaj taskove i startaj server
loadTasks()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("Failed to load tasks:", err);
  });


app.put("/tasks", async (req, res) => {
  const newTask = req.body; 

  if (!newTask || !newTask.taskId) {
    return res.status(400).json({ error: "Task data or taskId missing" });
  }

  const index = tasksData.findIndex(task => task.taskId === newTask.taskId);

  if (index !== -1) {
    // update postojećeg
    tasksData[index] = { ...tasksData[index], ...newTask };
    //console.log(`Task ${newTask.taskId} updated`);
  } else {
    // dodaj novi task
    tasksData.push(newTask);
    //console.log(`Task ${newTask.taskId} added`);
  }

  try {
    await fs.writeFile("./data/tasks.json", JSON.stringify(tasksData, null, 2));
  } catch (err) {
    console.error("Error writing file:", err);
  }

  res.json({ success: true, task: newTask });
});

app.delete("/tasks/:taskId", async (req, res) => {
  const { taskId } = req.params;

  // Pronađi index taska
  const index = tasksData.findIndex(task => task.taskId === taskId);

  if (index === -1) {
    return res.status(404).json({ error: `Task with id ${taskId} not found` });
  }

  // Ukloni task iz niza
  const removedTask = tasksData.splice(index, 1)[0];

  // Snimi promene u fajl
  try {
    await fs.writeFile("./data/tasks.json", JSON.stringify(tasksData, null, 2));
    console.log(`Task ${taskId} deleted`);
    res.json({ success: true, task: removedTask });
  } catch (err) {
    console.error("Error writing file:", err);
    res.status(500).json({ error: "Failed to save tasks after deletion" });
  }
});

