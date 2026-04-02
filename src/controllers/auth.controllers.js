const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");  // password la incrypt krt hash value madhe convert krte karn database
//  cha data koni pn pahu shakte so hash madhe 
// store hote pn hash madhun punha plaintext madhe convert hot nahi



async function registerUser(req, res) {

    const {username, email, password, role = "user"} = req.body;

    const isUserAlreadyExists = await userModel.findOne({

        $or:[  ///$or operator he if username match zal tr return krel nahi tr email match zala tr pn user return krel jri username different asel

            { username },
            { email }

        ]
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message: "User is already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({

        username,
        email,
        password: hash,
        role
    })

    const token = jwt.sign({

        id: user._id,
        role: user.role

    }, process.env.JWT_SECRET)

    res.cookie("token", token)


    res.status(201).json({
        message: "User register successfully...",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    })


}


async function loginUser(req, res){

    const { username, email, password } = req.body;

    const user = await userModel.findOne({

        $or: [

            { username},
            { email}
        ]
    })

    if(!user){
        return res.status(401).json({message: "invalid credentials"})
    }


    const isPasswordvalid = await bcrypt.compare(password, user.password);  // he password la hash madhe convert krte aani database 
    // chya password sobat compare krte


    if(!isPasswordvalid){
         return res.status(401).json({message: "invalid credentials"})
    }


    
    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "User login successfully...",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
    })



}


async function LogoutUser(req, res){
    res.clearCookie('token')
    res.status(200).json({
        message: "User logged out successfully..."
    })
}


module.exports = { registerUser, loginUser, LogoutUser }

                                                                                                                                                                 