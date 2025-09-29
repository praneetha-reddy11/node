// import {
//   platform as _platform,
//   arch,
//   hostname as _hostname,
//   cpus,
//   totalmem,
//   freemem,
//   uptime as _uptime,
//   type,
//   release,
//   networkInterfaces
// } from "os";
// import { writeFile,readFile } from "fs/promises";

// async function getSystemInfo() {
//   const cpuInfo = cpus() || [];

//   const systemInfo = {
//     platform: _platform(),
//     architecture: arch(),
//     hostname: _hostname(),
//     cpuModel: cpuInfo.length > 0 ? cpuInfo[0].model : "Unknown",
//     cpuCores: cpuInfo.length,
//     totalMemory: `${(totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
//     freeMemory: `${(freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
//     uptime: `${(_uptime() / 3600).toFixed(2)} hours`,
//     osType: type(),
//     osRelease: release(),
//     network: networkInterfaces(),
//   };

//   return systemInfo;
// }

// async function saveSystemInfo() {
//   try {
//     const systemInfo = await getSystemInfo();

//     // Format text output
//     const output = Object.entries(systemInfo)
//       .map(([key, value]) =>
//         typeof value === "object" ? `${key}: ${JSON.stringify(value, null, 2)}` : `${key}: ${value}`
//       )
//       .join("\n");

//     // Write text file
//     await writeFile("system-info.txt", output);
// //     console.log("✅ System info saved to system-info.txt");

//     // Write JSON file
//     await writeFile("system-info.json", JSON.stringify(systemInfo, null, 2));
//     console.log("✅ System info saved to system-info.json");

//     // Print to console
//     console.log("\n📋 System Information:\n");
//     console.log(output);
//   } catch (err) {
//     console.error("❌ Error writing file:", err);
//   }
// }

// // saveSystemInfo();
// import fs from 'fs';
// const contant = `A move signifies a fundamental life transition, marked by emotional attachment to a home, memories, and friends, yet also offering the potential for new experiences,
//                   personal growth, and a different lifestyle in a new environment. This transition involves logistical challenges of packing and relocating, a psychological process of 
//                   leaving the familiar behind, and the adaptive effort to embrace unfamiliar surroundings, forge new connections, and adjust to a different culture or pace of life.
//                    The impact of a move can profoundly influence ones perspective, fostering resilience and the ability to find comfort and opportunity even amidst significant change.`; 
// const Html = `
// <!doctype html>
// <html lang="en">
//   <head>
//     <meta charset="UTF-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Ecommers</title>
//   </head>
//   <body>
//    <p>${contant}</p>
//   </body>
// </html>`;

// fs.writeFile('./contant.txt', contant, (err)=> {
//   if(err){
//     console.log('error from contant',err);
//     return;
//   }
//   console.log('contant is successfully saved');
// } )

// fs.writeFile('./contant.html', Html, (err)=> {
//   if(err){
//     console.log('error from contant',err);
//     return;
//   }
//   console.log('contant is successfully saved');
// } )

// fs.readFile('./contant.html', 'Utf8',(err,data)=>{
//   if(err){
//     console.log('error from reading ./contant.html',err)
//     return;
//   }
//   console.log('contant is successfully readed');
//   console.log(data);
// })
import express from 'express';
const app = express();
const port = 3000;
app.use(express.json());

app.listen(port, () => {
    console.log('server is running')
})



let books = [];

app.get('/books', (req, res) => {
    res.json(books);
});

app.post('/books', (req, res) => {
    const { bookid, title, author, date } = req.body;

    if (!bookid || !title || !author || !date) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    books.push({ bookid, title, author, date });
    console.log("Book added:", req.body);

    res.status(201).json({ message: 'Book added successfully', book: req.body });
});

app.put('/books/:bookid', (req, res) => {
    const bookid = req.params.bookid;
    const index = books.findIndex(b => b.bookid == bookid);

    if (index !== -1) {
        books[index] = { ...books[index], ...req.body };
        res.json({ message: 'Book updated successfully', book: books[index] });
        console.log("Updated book:", books[index]);
    } else {
        res.status(404).send("Book not found");
    }
});

app.delete('/books/:bookid', (req, res) => {
    const bookid = req.params.bookid;
    const index = books.findIndex(b => b.bookid == bookid);

    if (index !== -1) {
        const removedBook = books.splice(index, 1);
        res.json({ message: 'Book deleted successfully', removedBook });
    } else {
        res.status(404).send("Book not found");
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});