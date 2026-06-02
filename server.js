const app = require("./app");

const PORT = process.env.PORT || 3000;

app.get("/status", (req, res) => {
  res.send("App is live");
});

app.listen(PORT, () => {
  console.log(`Server is running and listening on port ${PORT}`);
});
