const urlService = require('../services/urlService');

const getAllUrls = async(req, res) => {
        const urls = await urlService.getAll();
        res.status(200).json({ message : 'Urls fetched successfully', urls});
}

const createUrl = async(req, res) => {
    const { original_url } = req.body;
    const user_id = req.user.userId;
    if(!original_url){
        const error = new Error('Url is requirred');
        error.status = 404;
        throw error
    }
    const result = await urlService.create(original_url, user_id);
    res.status(200).json(result);
}

const redirectUrl = async(req, res) => {
    const { code } = req.params;
    if(!code){
        const error = new Error('Short code is requirred!');
        error.status = 500;
        throw error;
    }
    const original_url = await urlService.getOriginalUrl(code);
    res.redirect(original_url);
}

const getUserUrls = async(req,res) => {
    const user_id = req.user.userId;
    const urls = await urlService.getUserUrls(user_id);
    res.status(200).json({ message : 'Urls fetched successfully', urls});
}

module.exports = { getAllUrls, createUrl, redirectUrl, getUserUrls }