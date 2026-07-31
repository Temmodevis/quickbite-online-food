import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import { OAuth2Client } from "google-auth-library";

const JWT_SECRET = process.env.JWT_SECRET || "random#secret";
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

//login user
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "user does not exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid email or password" });
        }
  
        const token = createToken(user._id);
        res.json({ success: true, token });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while logging in user" });
    }
}

const createToken = (id) => {
    return jwt.sign({ id }, JWT_SECRET);
}

//register user
const registerUser = async (req, res) => {
    try {
        const name = req.body.name?.trim();
        const email = req.body.email?.trim();
        const password = req.body.password?.trim();

        if (!name || !email || !password) {
            return res.json({ success: false, message: "Missing required fields" });
        }
        
        //validating email format and strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Enter a valid email" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters long" });
        }

        //validate user input
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //create user
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });

        const user = await newUser.save();
        const token = createToken(user._id);

        res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while registering user" });
    }
}

const googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;
        if (!credential) {
            return res.json({ success: false, message: "Google credential is required" });
        }

        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const payload = ticket.getPayload();
        const email = payload?.email?.trim();
        const name = payload?.name?.trim() || payload?.email?.split("@")[0];

        if (!email || !payload?.email_verified) {
            return res.json({ success: false, message: "Google account email could not be verified" });
        }

        let user = await userModel.findOne({ email });
        if (!user) {
            const randomPassword = await bcrypt.hash(`${payload.sub}-${JWT_SECRET}`, 10);
            user = await new userModel({ name, email, password: randomPassword }).save();
        }

        const token = createToken(user._id);
        res.json({ success: true, token, name: user.name });
    } catch (error) {
        console.log("Google login error:", error.message);
        res.json({ success: false, message: "Google login failed" });
    }
}

export { loginUser, registerUser, googleLogin };
