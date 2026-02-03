const express = require("express");
const mysql = require("mysql");

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"suraj12",
    database:"ctf_labs"
})
  
module.exports = db;

