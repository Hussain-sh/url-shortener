const userService = require('../services/user.service');
const jwt = require('jsonwebtoken');

const signUp = async(req, res) => {
    const { email, password } = req.body;
    if(!email || !password){
        const error = new Error('Fields Missing.');
        error.status = 400;
        throw error
    }
    const newUser = await userService.signup(email, password);
    res.status(201).json({ message: 'User created successfully!', newUser });
}

const login = async(req, res) => {
    const { email, password } = req.body;
    const { access_token, refresh_token } = await userService.login(email, password);
    res.cookie("refresh_token", refresh_token, {
        httpOnly: true,
        secure: false
    });
    res.json({ access_token })
}

const refresh = async(req, res) => {
    const token = req.cookies.refresh_token;
    if(!token){
        const error = new Error('User not found!');
        error.status = 401;
        throw error;
    }
    const newAccessToken = await userService.refreshAccessToken(token);
    res.status(200).json({ access_token: newAccessToken });
}

const logout = async(req, res) => {
    const token = req.cookies.refresh_token;
    if(!token){
        const error = new Error('Token not found');
        error.status = 204;
        throw error;
    }
    const decoded = jwt.verify(token, process.env.REFRESH_SECRET);
    await userService.logout(decoded.userId);
    res.clearCookie("refresh_token");
    return res.sendStatus(204);
}

module.exports = { signUp, login, refresh, logout }