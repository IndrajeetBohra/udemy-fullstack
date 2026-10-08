import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

// let userIsAuthorised = false;

app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.urlencoded({ extended: true }));   express has bodyParser now

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// function passwordCheck(req, res, next) {
//   const password = req.body["password"];
//   if (password === "IHATEMYSELF") {
//     userIsAuthorised = true;
//   }
//   next();
// }

// app.use(passwordCheck);

app.post("/check", (req, res) => {
  const password = req.body["password"];
  if (password === "FUCKMYLIFE") {
    res.sendFile(__dirname + "/public/secret.html");
  } else {
    // res.sendFile(__dirname + "/public/index.html");
    res.redirect("/");
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
