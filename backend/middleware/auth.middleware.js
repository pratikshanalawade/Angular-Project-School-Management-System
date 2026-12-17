const jwt = require("jsonwebtoken")
function authenticateJWT(req , res, next){
    const authHeader = req.header("Authorization");
    console.log(authHeader);
    const token = authHeader && authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({ error:"Access Denied,token missing"});
    }
    try{
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch(error){
        console.error("jwt verification error", error);
        return res.status(400).json({error:"Inavlid token"});
    }
    
}

module.exports = authenticateJWT;