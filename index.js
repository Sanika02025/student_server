import express from "express";
import morgan from "morgan";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(express.static("public")); // ✅ added

// ROUTES

app.get("/", (req, res) => {
  res.send("Welcome to Node.js Server");
});

app.get("/about", (req, res) => {
  res.send("Name: Sanika | Roll No: 23 | Course: Computer Engineering");
});

app.get("/contact", (req, res) => {
  res.send("Email: sanika@gmail.com");
});

app.post("/register", (req, res) => {
  res.status(201).send("Student Registered Successfully");
});

app.put("/update", (req, res) => {
  res.status(200).send("Student Updated Successfully");
});

// ✅ FORM ROUTE
app.post("/submit", (req, res) => {
  const { name, branch, year } = req.body;

  res.send(`
    Student Name: ${name}<br>
    Branch: ${branch}<br>
    Year: ${year}
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.set("view engine", "ejs");
app.get("/profile", (req, res) => {
  res.render("profile", {
    name: "Sanika",
    branch: "Computer Engineering",
    year: "SE"
  });
});