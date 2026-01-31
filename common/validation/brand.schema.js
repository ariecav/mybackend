const Joi = require('joi');

const brandSchema = Joi.object({
    nama_brand: Joi.string().min(3).max(100).required(),
    negara: Joi.string().min(2).max(50).required(),
    saham: Joi.number().integer().min(0).required(),
    owner: Joi.string().min(3).max(100).required()
});

module.exports = {
    brandSchema
};
