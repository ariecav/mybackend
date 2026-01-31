const MakananSchema = {
    tableName: 'makanan',
    fields: {
        id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
        nama_makanan: 'TEXT NOT NULL',
        negara: 'TEXT NOT NULL',
        harga: 'INTEGER NOT NULL'
    }
};

module.exports = MakananSchema;
