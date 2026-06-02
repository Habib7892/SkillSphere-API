const express = require("express");
const app = express();

app.use(express.json());

let courses = [
  { id: 1, name: "Reactjs" },
  { id: 2, name: "MongoDb" },
];

// GET: Fetch all courses
app.get("/api/courses", (req, res) => {
  res.status(200).json(courses);
});

// POST: Create a new course
app.post("/api/courses", (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: "Course name is required" });
  }

  const newCourse = {
    id: courses.length + 1,
    name: req.body.name,
  };

  courses.push(newCourse);
  res.status(201).json(newCourse);
});

module.exports = app;
