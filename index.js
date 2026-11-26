const express = require("express");
const app = express();
app.get("/", (_, res) => res.send("Hello from Node.js 🚀"));
app.listen(3000, () => console.log("listening on :3000"));
