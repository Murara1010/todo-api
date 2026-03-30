const express = require("express");// THIS  CALLS THE EXPRESS LIBRARY
const app = express(); // CREATE AN EXPRESS APPLICATION

app.use(express.json()); // allows JSON data


let todos = [];
let id = 1;//Store tasks (temporary database)


//Create a task: Read.
app.post("/todos", (req, res) => {
  const { title } = req.body;

  const newTodo = {
    id: id++,
    title,
    completed: false
  };

  todos.push(newTodo);
  res.json(newTodo);
});

//Get all tasks
app.get("/todos", (req, res) => {
  res.json(todos);
});

//Mark as done: Update
app.put("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.completed = true;
  res.json(todo);
});

//Delete a task
app.delete("/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.json({ message: "Deleted successfully" });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});

