const Joi = require('joi');

const makananSchema = Joi.object({
    nama_makanan: Joi.string().min(3).max(100).required(),
    negara: Joi.string().min(2).max(50).required(),
    harga: Joi.number().integer().min(0).required()
});

module.exports = {
    makananSchema
};
