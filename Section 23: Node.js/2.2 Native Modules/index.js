const fs = require("fs");
// fs.writeFile("test.txt", "Hello from NodeJS!", (err) => {
//   if (err) throw err;
//   console.log("The file hsa been saved!");
// });
fs.readFile("message.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
