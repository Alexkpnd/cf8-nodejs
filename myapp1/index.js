const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) =>{
    console.log('About Page');
    res.send("This is the About Page")
})

app.get('/help', (req, res) => {
    console.log('Help Page');
    res.send("This is the Help Page")
})

app.get('/user', (req, res) => {
    console.log('User Page');
    let query = req.query;
    console.log(query);
    let name = query.name;
    let surname = query.surname;

    console.log(name, surname);

    res.send(`User query parameters: ${name} ${surname}`);
})

app.get('/user/:name/:surname', (req, res) =>{

    let params = req.params;
    console.log(params);
    let name = params.name;
    let surname = params.surname;

    res.send(`User path parameters: ${name} ${surname}`);

})

app.listen(port, () => {
  console.log(`Server is  up, listening on port ${port}`)
})
