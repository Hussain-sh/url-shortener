const pool = require("../config/db");

const getAllUrls = async() => {
    const query = 'Select * from urls';
    const result = await pool.query(query);
    return result.rows;
}

const createUrl = async(original_url, shortcode, user_id) => {
    const query = 'INSERT INTO urls (original_url, short_code, user_id) VALUES ($1, $2, $3) RETURNING *';
    const result = await pool.query(query, [original_url, shortcode, user_id]);
    return result.rows[0];
}

const findByCode = async(short_code) => {
    const query = 'SELECT * FROM urls WHERE short_code = $1';
    const result = await pool.query(query, [short_code]);
    return result.rows[0];
}

const getUrlsByUserId = async(user_id) => {
    const query = 'Select * from urls WHERE user_id = $1';
    const result = await pool.query(query, [user_id]);
    return result.rows;
}

module.exports = { getAllUrls, createUrl, findByCode, getUrlsByUserId }