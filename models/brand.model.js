const BrandSchema = {
    tableName: 'brand',
    fields: {
        id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
        nama_brand: 'TEXT NOT NULL',
        negara: 'TEXT NOT NULL',
        saham: 'INTEGER NOT NULL',
        owner: 'TEXT NOT NULL'
    }
};

module.exports = BrandSchema;
