import express from 'express';
import mysql2 from 'mysql2';
import dotenv from 'dotenv';
import session from 'express-session';

import { validateForm } from './validation.js';
dotenv. config();

const pool= mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
 }).promise();

const app = express();

app.use(session({
    secret:process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60}
}));

function requireLogin(req, res, next){
    if (req.session.loggedIn) {
        next();
    } else {
        res.redirect('/login');
    }
}

const PORT = 3002;
const contacts =[];

app.use(express.static('public'));

app.use(express.urlencoded({ extended: true}));

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
   res.render('home');
});

app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

app.post('/login', (req, res) => {
 
    // Get the values the user typed into the form
    const username = req.body.username;
    const password = req.body.password;
 
    // Compare them to the username and password stored in .env
    if (username === process.env.ADMIN_USER &&
        password === process.env.ADMIN_PASSWORD) {
 
        // Correct! Remember that this user is logged in
        req.session.loggedIn = true;
 
        // Send them to the admin page
        res.redirect('/admin');
 
    } else {
        // Wrong username or password - show the form again with an error
        res.render('login', { error: 'Invalid username or password.' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    })
})

app.get('/admin', requireLogin, async(req, res) => {
      try {
        // Fetch all orders from the database, newest first
        const contacts =  await pool.query('SELECT * FROM contacts ORDER BY timestamp DESC');
	  console.log(contacts[0]);


        // Render the admin page with the orders
        res.render('admin', { contacts: contacts[0] });


    } catch(err) {


        console.error('Database error:', err);
        res.status(500).send('Database error: ' + err.message);
    }
});

app.post('/submit-contact',  async(req, res) => {
    try{
    
    const contact = req.body;

     const valid = validateForm(order);
        if (!valid.isValid) {
            console.log(valid);
            res.render('home', { errors: valid.errors});
            return;
        }
        
    console.log(contact);
   const sql = `INSERT INTO contacts (fname, lname, jobTitle, company, linkedIn, email, met, other, message, mailList, method)
   VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

//CREATE AN ARRAY OD PARAMETERS FROM JOB DATA
const params =[
    contact.fname,
    contact.lname,
    contact.jobTitle,
    contact.company,
    contact.linkedIn || null,
    contact.email || null,
    contact.met,
    contact.other,
    contact.message,
    contact.mailList === 'on',
    contact.method ?? null
];
   
const [result] = await pool.execute(sql, params);

   //Display confirmation page
   res.render('confirmation',{contact});

} catch (err){
     console.error('Contact was not submitted:', err);
    res.status(500).send('contact was not submitted: ' + err.message);
}
   
});




app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
}); 
