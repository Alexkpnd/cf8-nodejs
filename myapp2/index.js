const express = require('express');
const app = express();
const port = 3000;

// ενδιάμεσες συναρτήσεις.
app.use(express.json());
app.use(express.urlencoded({extended:true}));


//app.use('/', express.static('static_files'));
app.set('view engine', 'ejs');

const logger = (req, res, next) => {
    let url = req.url;
    console.log("Logger: ", req.body);

    let time = new Date();
    console.log(`Received request for ${url} at ${time}`);

    next();
    //return res.send("Not authenticated.")
};


app.get('/user', (req, res) =>{
    console.log('User page');
    let userData = req.query;
    console.log('userData: ', userData);

    let firstname = userData.firstname;
    let lastname = userData.lastname;

    res.send(` GET >> Firstname: ${firstname}, Lastname: ${lastname}`)
});

app.post('/user', logger, (req, res) =>{
    let userData = req.body;
    
    console.log("UserData Post request: ", userData);
    

    let firstname = userData.firstname;
    let lastname = userData.lastname;
    //res.send -->  send back text.
    //res.send(` POST >> Firstname: ${firstname}, Lastname: ${lastname}`)
    res.json(userData);
});

app.get('/users/ejs',  (req, res) => {
    console.log("Ejs Users");

    const users = [
        {
            "name": "name1",
            "surname": "surname1",
            "mail": "mail1",
            "sex": "sex1"

        },
        {
            "name": "name2",
            "surname": "surname2",
            "mail": "mail2",
            "sex": "sex2"

        },
    
    ]

    res.render('users', {users})
})


app.post("/userForm", (req, res) =>{
    console.log("Form Data: ", req.body);

    res.send(`Fullname: ${req.body.firstname} ${req.body.lastname}, email: ${req.body.email}, sex: ${req.body.sex}`);




})

app.listen(port, () => {
    console.log(`Server is up running at port: ${port}`)
})