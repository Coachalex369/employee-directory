import express from "express";
import employees from "#db/employees";

const app = express();

app.use(express.json());

/* ROOT */
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

/* ALL EMPLOYEES */
app.get("/employees", (req, res) => {
  res.send(employees);
});

/* RANDOM - MUST BE BEFORE :id */
let lastRandomId = null;

app.get("/employees/random", (req, res) => {
  let random;

  do {
    random = employees[Math.floor(Math.random() * employees.length)];
  } while (employees.length > 1 && random.id === lastRandomId);

  lastRandomId = random.id;

  res.send(random);
});

/* EMPLOYEE BY ID */
app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);

  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

export default app;