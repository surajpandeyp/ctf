const express = require("express");
const db = require("../db");
const jwt = require("jsonwebtoken");
const Docker = require("dockerode");
const router = express.Router();

const docker = new Docker({ socketPath: "/var/run/docker.sock" });

const SECRET = "surajpandeysurajpandeysurass";

const LABS = {
    1:"myweb_lab"
}


router.post("/register", (req,res) =>{
    const {username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({message:"All fields are required"})
    }

    const q = "INSERT INTO users (username, email, password) VALUES (?,?,?)";
    db.query(q, [username , email, password], (err,result) =>{

        if(err){
            return res.status(500).json({message:"Database error", err})
        }

        return res.status(201).json({message:"User resistred successfully"})
    })

});    


router.post("/login", (req,res) =>{
    const {username , password} = req.body;

    if(!username || !password){
        return res.status(400).json({message:"All fields are required"});
    }

    const slq = "SELECT * FROM users WHERE username = ? AND password = ?";

    db.query(slq, [username , password], (err, result) =>{
        if(err){
            return res.status("500").json({message:"Databse error", err});
        }
        if(result.length === 0) {
            return res.status(401).json({message:"Invalid credentials"}) 
        } 
        
        const user = result[0];

        const token = jwt.sign({id:user.id, username:user.username}, SECRET , {expiresIn:"1h"});

        return res.status(200).json({
            message:"Login seccessful",
            token,
            user:{
                id:user.id,
                username:user.username,
            }
        })
        
    })     
})

router.post("/verify", (req,res) =>{
    const {token} = req.body;

    if(!token){
        return res.status(400).json({message:"token is required"});
    }

    const decoded = jwt.verify(token, SECRET);

    if(!decoded){
        return res.send().json({message:"Invalid token"});
    }
    return res.status(200).json({message:"token is valid"});
})

router.post("/start-lab", async(req,res) =>{
    const {labID} = req.body;

   const image = LABS[labID];

   if(!image){
    return res.status(400).json({message:"invalid lab id"})
   }
    // Simulating lab instance creation
    try{
        const container = await docker.createContainer({
            Image:image,
            Tty:true,
            ExposedPorts: {'80/tcp': {} },
            HostConfig:{
                PortBindings: {'80/tcp': [{ HostPort: '0'}] }
            }
        });

        await container.start();

        const info = await container.inspect();
        const ip = info.NetworkSettings.IPaddress;

        res.json({
            containerid:container.id,
            ip:ip
        })
    }
        
    catch(err){
        console.log(err);
        
    }
})

module.exports = router;