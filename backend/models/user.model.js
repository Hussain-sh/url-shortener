const pool = require("../config/db");

const createUser = async(email, password) => {
    const query = 'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *';
    const result = await pool.query(query, [email, password]);
    return result.rows[0];
}

const findByEmail = async(email) => {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
}

const saveRefreshToken = async(userId, token) => {
    const query = 'UPDATE users SET refresh_token = $2 WHERE id = $1';
    await pool.query(query, [userId, token]);
}

const findById = async(userId) => {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [userId]);
    return result.rows[0];
}

const logout = async(user_id, token) => {
    const query = 'Update users set refresh_token = $2 where id = $1';
    return await pool.query(query, [user_id, token]);
}

module.exports = { createUser, findByEmail, saveRefreshToken, findById, logout }