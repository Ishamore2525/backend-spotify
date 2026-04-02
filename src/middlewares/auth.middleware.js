


//properties of middleware

// 1)  request ke ander jo bhi data aata hai sab read kr ssakta hai
// 2)  request ke andr jo bhi data aata hai usse modify bhi kr sakta hai
// 3)  response bhi send kr sakta hai



const jwt = require("jsonwebtoken");


async function authArtist(req, res, next){

    const token = req.cookies.token;

    if(!token){

        return res.status(401).json({
            message: "Unauthorized.."
        })
    }

    try{

        const decoded = jwt .verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "artist"){

            return res.status(403).json({
                message: "You don't have access to create music"
            })
        }

        req.user = decoded;

        next()

    }
    catch(err){

        return res.status(401).json({

            message: "Unauthorized... "
        })
    }
}

async function authUser(req, res, next){

    const token = req.cookies.token;

    if(!token){

        return res.status(401).json({

            message: "Unauthorized.."
        })
    }

    try{

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "user")
        {
            return res.status(403).json({
                message: "You don't have access the musics.."
            })
        }

        req.user = decoded;



        next()

    }
    catch(err){

        return res.status(401).json({
            message: "Unauthorized... "
        })
    }
}

module.exports = {authArtist, authUser};