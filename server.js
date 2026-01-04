const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const cors = require('cors');
const knex = require('knex'); 

const register = require('./controllers/register');
const signin = require('./controllers/signin');
const profile = require('./controllers/profile');
const image = require('./controllers/image');

const db = knex({
  client: 'pg',
  connection: {
    host: '127.0.0.1',
    user: 'elena',
    password: '',
    database: 'smart-brain',
    port: 5432,
  },
});

db.select('*').from('users').then(data => {
  console.log(data);
}).catch(err => {
  console.log('Database connection error:', err);
});

const bcrypt = require('bcrypt');
app.use(bodyParser.json());
app.use(cors());
const port = 3000;

app.get('/', (req, res) => { res.send('success')})
app.post('/signin', (req, res) => {signin.handleSignin(req, res, db, bcrypt)})
app.post('/register', (req, res) => {register.handleRegister(req, res, db, bcrypt)})
app.get('/profile/:id', (req, res) => {profile.handleProfileGet(req, res, db)})
app.put('/image', (req, res) => {image.handleImage(req, res, db)})
app.post('/imageurl', (req, res) => { image.handleApiCall(req, res)})


// // Load hash from your password DB.
// bcrypt.compare("bacon", hash, function(err, res) {
//     // res == true
// });
// bcrypt.compare("veggies", hash, function(err, res) {
//     // res = false
// });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// -- resr = this is q=working
// / signin --> POST = success/fail
// / register --> POST = user
// / profile/:userId --> GET = user
// / image --> PUT --> user

// -- signin flow
// --> try to login
// --> if success, then save token to cookies
// --> redirect to the profile page
// --> if fail, then redirect to the signin page

// -- register flow