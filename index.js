const express = require("express");
const app = express();
const port = 3000;


app.use(express.json());



app.get("/hello", (req, res) => {
  res.send("Hello world");
});


app.post("/user", (req, res) => {
  res.json({
    message: "User data received",
    data: req.body,
  });
});


app.put("/update", (req, res) => {
  res.json({
    message: "Update route called",
    data: req.body,
  });
});


app.delete("/delete", (req, res) => {
  res.json({
    message: "Delete route called",
  });
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
