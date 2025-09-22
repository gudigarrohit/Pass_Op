 const express = require('express')
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const bodyparser = require('body-parser')
const cors = require('cors')

dotenv.config()

// Connection URL
const url = 'mongodb://localhost:27017/passOp';
const client = new MongoClient(url);

// Database Name
const dbName = 'passOp';
const app = express()
const port = 3000
client.connect();
app.use(bodyparser.json())
app.use(cors())

//get all the passwords
app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})
//save the password
app.post('/', async (req, res) => {
    try {
        const password = req.body
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const findResult = await collection.insertOne(password);
        res.send({ success: true, result: findResult })
    } catch (err) {
        console.log(err)
        res.status(500).send({ success: false, error: err.message })
    }
})

//delete the password
app.delete('/', async (req, res) => {
    try {
        const password = req.body
        const db = client.db(dbName);
        const collection = db.collection('passwords');
        const findResult = await collection.deleteOne(password);
        res.send({ success: true, result: findResult })
    } catch (err) {
        console.log(err)
        res.status(500).send({ success: false, error: err.message })
    }
})

app.listen(port, () => {
    console.log(`Example app listening on ported http://localhost:${port}`)
})