const express = require('express');
const routes = express.Router();
const controller = require('../controllers/controller');

routes.get('/',controller.homepage);
routes.get('/aboutus', controller.aboutuspage);
routes.get('/blog', controller.blogpage);
routes.get('/contact', controller.contactpage);
routes.get('/gallery', controller.gallerypage);
routes.get('/services', controller.servicespage);

routes.post('/contact', controller.savecontact);
routes.get('/showcontacts', controller.showcontacts);


module.exports = routes;