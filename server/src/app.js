'use strict';
const express = require('express');
const cors = require('cors');
const path = require('node:path');
const { config } = require('./config/env');
const healthRoutes = require('./routes/health.routes');
const authRoutes = require('./routes/authRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const app = express();

//view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//middleware
app.use(cors({ origin: config.clientOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.get('/', (req, res) => res.redirect('/login'));
app.use('/health', healthRoutes);
app.use(authRoutes);
app.use(notFound);
app.use(errorHandler);
module.exports = app;
