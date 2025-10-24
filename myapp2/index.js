const express = require('express');
const app = express();
const port = 3000;

// ενδιάμεσες συναρτήσεις.
app.use(express.json());

app.get('/user', (req, res) =>{
    console.log('User page');
    let userData = req.query;
    console.log('userData: ', userData);

    let firstname = userData.firstname;
    let lastname = userData.lastname;

    res.send(` GET >> Firstname: ${firstname}, Lastname: ${lastname}`)
});

app.post('/user', (req, res) =>{
    let userData = req.body;
    
    console.log("UserData Post request: ", userData);
    
    let firstname = userData.firstname;
    let lastname = userData.lastname;
    //res.send(` POST >> Firstname: ${firstname}, Lastname: ${lastname}`)
    res.json(userData);
});

app.listen(port, () => {
    console.log(`Server is up running at port: ${port}`)
})