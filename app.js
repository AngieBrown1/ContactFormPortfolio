import express from 'express';
import mysql2 from 'mysql2';
import dotenv from 'dotenv';
import session from 'express-session';

dotenv. config();

const pool= mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
 }).promise();

const app = express();
const PORT = 3002;
const contacts =[];

app.use(express.static('public'));

app.use(express.urlencoded({ extended: true}));

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
   res.render('home');
});


app.get('/admin', async(req, res) => {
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
