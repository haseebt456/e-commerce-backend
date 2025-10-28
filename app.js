/* let express  = require('express')
let cookieParser = require('cookie-parser')
var expressLayouts = require("express-ejs-layouts");
let mongoose = require('mongoose')
let session = require('express-session')
let app = express();
var indexRouter = require('./routes/index')
let myAccount = require('./routes/myAccount')
let shopRouter = require('./routes/shop')
let sessionAuth = require('./middlewares/sessionAuth')
let checkSessionAuth = require('./middlewares/checkSessionAuth')
let logger = require('./middlewares/logger')
const adminProductRoutes = require('./routes/adminProducts');

const adminVehicleRoutes = require('./routes/adminVehicle');
const publicVehicleRoutes = require('./routes/vehicle');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'mysession',
  resave: true,
  saveUninitialized: true,
  cookie: {
    maxAge: 1000 * 60 * 60, 
    httpOnly: true,
    sameSite: 'lax'      
  }
}));

app.set("view engine","ejs")
app.use(express.static("public"));
app.use(expressLayouts)
app.use(cookieParser());
app.use(logger)

app.use('/',sessionAuth,indexRouter)
app.use('/myAccount',sessionAuth,checkSessionAuth,myAccount)
app.use('/shop',sessionAuth,shopRouter)
app.use('/admin', adminVehicleRoutes);
app.use('/admin',adminProductRoutes)
app.use('/vehicles', publicVehicleRoutes);
app.use((req,res)=>{
  res.status(404).send("Page not found")
})


connectionString = ' mongodb://localhost:27017/myFullStackApp'
const connectionPromise = mongoose
  .connect(connectionString, { useUnifiedTopology: true, useNewUrlParser: true})
  connectionPromise.then(() => console.log("Connected to " + connectionString))
  .catch((error) => console.log(error.message));

app.listen(3000, ()=>{
    console.log("server running on port 3000")
}) */

    let express = require('express');
let cookieParser = require('cookie-parser');
let mongoose = require('mongoose');
let session = require('express-session');
let cors = require('cors');
let app = express();

let indexRouter = require('./routes/index');
let myAccount = require('./routes/myAccount');
let shopRouter = require('./routes/shop');
let sessionAuth = require('./middlewares/sessionAuth');
let checkSessionAuth = require('./middlewares/checkSessionAuth');
let logger = require('./middlewares/logger');
const adminProductRoutes = require('./routes/adminProducts');
const adminVehicleRoutes = require('./routes/adminVehicle');
const publicVehicleRoutes = require('./routes/vehicle');

// 🔹 Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger);

// 🔹 Enable CORS (Next.js frontend will run on port 3000)
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// 🔹 Express session
app.use(session({
  secret: 'mysession',
  resave: true,
  saveUninitialized: true,
  cookie: {
    maxAge: 1000 * 60 * 60, 
    httpOnly: true,
    sameSite: 'lax'
  }
}));


app.use(express.static('public'));

// 🔹 Register routes as APIs
// Auth routes (no session check)
app.use('/api/auth', indexRouter);
// Protected routes (require session)
app.use('/api/myAccount', sessionAuth, checkSessionAuth, myAccount);
app.use('/api/shop', sessionAuth, shopRouter);
app.use('/api/admin',  adminVehicleRoutes);
app.use('/api/admin',  adminProductRoutes);
app.use('/api/vehicles', publicVehicleRoutes);

// 🔹 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "API endpoint not found" });
});

// 🔹 Connect to MongoDB
const connectionString = 'mongodb://localhost:27017/myFullStackApp';
mongoose.connect(connectionString, {
  useUnifiedTopology: true,
  useNewUrlParser: true
}).then(() => console.log("Connected to " + connectionString))
  .catch(error => console.log(error.message));

// 🔹 Start server
app.listen(5000, () => {
  console.log("Backend API running on http://localhost:5000");
});
