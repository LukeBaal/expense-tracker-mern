const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const morgan = require('morgan');
const PouchDB = require('pouchdb');
PouchDB.plugin(require('pouchdb-find'));

dotenv.config({ path: './config/config.env' });

// connectDB();
exports.db = new PouchDB(process.env.POUCH_URI, {
  skip_setup: true
}); //connectPouchDB();

// Google Auth
const { OAuth2Client } = require('google-auth-library');
const CLIENT_ID=process.env.CLIENT_ID;
const client = new OAuth2Client(CLIENT_ID);

const transactions = require('./routes/transactions');
const { allowedNodeEnvironmentFlags } = require('process');

const app = express();

app.use(express.json());
app.use(cookieParser)

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.post('/login', (req,res)=>{
  let token = req.body.token;

  async function verify() {
      const ticket = await client.verifyIdToken({
          idToken: token,
          audience: CLIENT_ID,
      });
      const payload = ticket.getPayload();
      const userid = payload['sub'];
    }
    verify()
      .then(()=>{
          res.cookie('session-token', token);
          res.send('success')
      })
      .catch(console.error);
});

exports.checkAuthenticated = (req, res, next) => {
  let token = req.cookies['session-token'];

  let user = {};
  async function verify() {
      const ticket = await client.verifyIdToken({
          idToken: token,
          audience: CLIENT_ID,  // Specify the CLIENT_ID of the app that accesses the backend
      });
      const payload = ticket.getPayload();
      user.name = payload.name;
      user.email = payload.email;
      user.picture = payload.picture;
    }
    verify()
    .then(() => {
        req.user = user;
        next();
    })
    .catch(_err => {
        res.redirect('/login');
    })

}

app.use('/api/v1/transactions', transactions);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/build'));

  app.get('*', (_req, res) =>
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'))
  );
}

const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold
  )
);
