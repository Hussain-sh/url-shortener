const { nanoid } = require('nanoid');
const urlModel = require('../models/urlModel');

const getAll = async() => {
    const urls =  await urlModel.getAllUrls();
    if(urls.length === 0){
            const error = new Error('No urls found!');
            error.status = 404;
            throw error;
    }
    return urls;
}

const create = async(original_url, userId) => {
    const shortcode = nanoid(6);
    const base_url = process.env.BASE_URL;
    const newUrl = await urlModel.createUrl(original_url, shortcode, userId);
    return {
        ...newUrl,
        short_url: `${base_url}/${shortcode}`
    }
}

const getOriginalUrl = async(short_code) => {
    const result = await urlModel.findByCode(short_code);
    if(!result){
        const error = new Error('Url not found!');
        error.status = 404;
        throw error;
    }
    const original_url = result.original_url;
    return original_url;
}

const getUserUrls = async(user_id) => {
    const urls =  await urlModel.getUrlsByUserId(user_id);
    if(urls.length === 0){
        const error = new Error('No urls found!');
        error.status = 404;
        throw error;
    }
    return urls;
}

module.exports = { getAll, create, getOriginalUrl, getUserUrls }