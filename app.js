const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to Student API');
});

app.get('/student',(req,res)=>{
    res.json({
        id:1,
        name: "aya adil muhammed",
        department: "IT"
    });
});

app.get('/about', (req,res)=>{
     res.json({
        course: "Full-Stack Application Development",
        week: 4,
        topic: "Backend Fundamentals"
    });
});




app.get('/skills', (req,res)=>{
     res.json([
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js"
    ]);
});

app.get('/students', (req,res)=>{
     res.json([
        {
            id:1,
            name:"Saman"
        },
        {
            id:2,
            name:"Simav"
        },
        {
            id:3,
            name:"Arziv"
        },
        {
            id:4,
            name:"Lava"
        }
    ]);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});