const express = require('express');
const app = express();
require('dotenv').config();
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT || 5000;

const urlRoutes = require("./routes/urlRoutes");
const userRoutes = require("./routes/user.routes");

app.use('/', urlRoutes);
app.use('/auth', userRoutes);

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server listening on ${port}`);
})