const fs = require('fs');
const path = require('path');

const homepage = (req, res) => {
  res.render('index');
};

const aboutuspage = (req, res) => {
  res.render('pages/aboutus');
};

const blogpage = (req, res) => {
  res.render('pages/blog');
};

const contactpage = (req, res) => {
  res.render('pages/contact');
};

const gallerypage = (req, res) => {
  res.render('pages/gallery');
};

const servicespage = (req, res) => {
  res.render('pages/services');
};

const savecontact = (req, res) => {
  const contact = {
    fullname: req.body.fullname,
    email: req.body.email,
    subject: req.body.subject,
    message: req.body.message,
    date: new Date()
  };

  const dataDir = path.join(__dirname, '../data');
  const filePath = path.join(dataDir, 'contact.json');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  let oldData = [];
  if (fs.existsSync(filePath)) {
    oldData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }

  oldData.push(contact);
  fs.writeFileSync(filePath, JSON.stringify(oldData, null, 2));

  res.redirect('/showcontacts');
};

const showcontacts = (req, res) => {
  const filePath = path.join(__dirname, '../data/contact.json');

  let contacts = [];
  if (fs.existsSync(filePath)) {
    contacts = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }

  res.render('pages/showcontacts', { contacts });
};

module.exports = {homepage,aboutuspage,blogpage,contactpage,gallerypage,servicespage,savecontact,showcontacts};