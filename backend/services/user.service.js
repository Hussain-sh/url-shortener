const bcrypt = require('bcrypt');
const userModel = require('../models/user.model');
const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');

const signup = async(email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return await userModel.createUser(email, hashedPassword);
}

const login = async(email, password) => {
    const user = await userModel.findByEmail(email);
    if(!user){
        const error = new Error('Email not found.');
        error.status = 401;
        throw error;
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        const error = new Error('Invalid Credentials');
        error.status = 401;
        throw error;
    }
    const access_token = generateAccessToken(user);
    const refresh_token = generateRefreshToken(user);
    await userModel.saveRefreshToken(user.id, refresh_token);
    return { access_token, refresh_token, user };
}

const refreshAccessToken = async(token) => {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.REFRESH_SECRET);
    const user = await userModel.findById(decoded.userId);

    if(!user || user.refresh_token !== token){
        const error = new Error('Invalid Refresh Token');
        error.status = 403;
        throw error
    }

    const newAccessToken = generateAccessToken(user);
    return newAccessToken;
}

const logout = async(user_id) => {
    await userModel.logout(user_id, null);
}


module.exports = { signup, login, refreshAccessToken, logout }