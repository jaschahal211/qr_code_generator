// /* 
// 1. Use the inquirer npm package to get user input.
// 2. Use the qr-image npm package to turn the user entered URL into a QR code image.
// 3. Create a txt file to save the user input using the native fs node module.
// */
// import qr from "qr-image"
// import inquirer from "inquirer"
// import fs from "fs"

// inquirer
// .prompt([
//     {
//     message:"Enter your URL:",
//     name:"URL"
//     }
// ])
// .then((answer)=>{
//     const url=answer.URL
//     const qr_png=qr.image(url,{type:"png"})
//     qr_png.pipe(fs.createWriteStream("qr_png.png"))
//     fs.writeFile("url.txt",url,(err)=>{
//         if(err)
//         {
//             console.error(err)
//         }
//         console.log("successfully done")

//     })
// })
// .catch((error) => {
//     if (error.isTtyError) {
//       console.log("❌ Prompt couldn't be rendered in the current environment");
//     } else {
//       console.error("❌ Something went wrong:", error);
//     }
//   });
import qr from "qr-image";
import fs from "fs";
import express from "express";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple form to enter URL
app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/generate">
      <input type="text" name="url" placeholder="Enter URL" />
      <button type="submit">Generate QR</button>
    </form>
  `);
});

// Handle form submission
app.post("/generate", (req, res) => {
  const url = req.body.url;
  if (!url) return res.send("❌ No URL provided");

  // Generate QR code
  const qr_png = qr.image(url, { type: "png" });
  const filename = "qr_png.png";
  qr_png.pipe(fs.createWriteStream(filename));

  // Save URL to txt
  fs.writeFile("url.txt", url, (err) => {
    if (err) console.error(err);
  });

  res.send(`✅ QR code generated! Check file: ${filename}`);
});

// Use Railway port or fallback to 3000
const PORT = process.env.PORT || 8080; // use Railway's port
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

