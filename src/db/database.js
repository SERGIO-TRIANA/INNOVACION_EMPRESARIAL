const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'barberAppointmentDB';

let db;

const connectDB = async () => {
    if (!db) {
        const client = new MongoClient(url, { useNewUrlParser: true, useUnifiedTopology: true });
        await client.connect();
        db = client.db(dbName);
    }
    return db;
};

const getAppointmentsCollection = async () => {
    const database = await connectDB();
    return database.collection('appointments');
};

const getBarbershopsCollection = async () => {
    const database = await connectDB();
    return database.collection('barbershops');
};

module.exports = {
    connectDB,
    getAppointmentsCollection,
    getBarbershopsCollection,
};