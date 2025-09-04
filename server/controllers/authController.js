const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// const generateToken = (id) => {
//     return jwt.sign({ id }, "secretkey", { expiresIn: "30d" }); // պահիր .env-ում
// };

// Register
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // hash password
        // const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: password,
        });

        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
        });
    } catch (err) {
        console.error("🔥 Register error:", err);
        res.status(500).json({ message: "Server error" });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // փնտրում ենք user-ին
        const user = await User.findOne({ where: { email },attributes: ['id', 'name', 'email', 'password']  });
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        // password check
        const isMatch = await user.checkPassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }
        // ✅ Այստեղ արդեն user-ը կա, հիմա կարելի է JWT ստեղծել
        const token = jwt.sign({ id: user.id }, "secretkey", { expiresIn: "30d" });
        const obj = {
                // id: user.id,
                token,
                success: true
        }
        console.log(obj)
        return res.status(200).json(obj);
    } catch (err) {
        console.error("🔥 Login error:", err);
        res.status(500).json({ message: "Server error" });
    }
};