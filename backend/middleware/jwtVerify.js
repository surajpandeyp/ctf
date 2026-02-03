const express =  require("express");
const jwt = require("jsonwebtoken");

const SECRET = "surajpandeysurajpandeysurass";

const jwtVerify = (req,res,next) =>{
    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({message:"Authorization header missing"});
    }
    const token = authHeader.split(" ")[1];

    try{
        jwt.verify(token, SECRET);
        next();
    }catch(err){
        return res.status(403).json({message:"Invalid or expired token"});
    }

}

module.exports = jwtVerify;