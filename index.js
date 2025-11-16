
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');

const app = express();

const port = process.env.PORT || 3000;



// middleware
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://smartdbUser:nzY55c6DQlpaiQ6q@cluster0.3tedund.mongodb.net/?appName=Cluster0";


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


app.get('/', (req,res)=> {
    res.send("Smart serer is running");
})



async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");


    const db = client.db('smart_db');
    const productsCollection = db.collection('products');

    app.get('/products', async(req,body) => {
        const cursor = productsCollection.find();
        const result = await cursor.toArray();
        res.send(result);
    })

    app.get('/products/:id', async(req,res)=> {
        const id = req.params.id;
        const query = {_id: new ObjectId(id)};
        const result = await productsCollection.findOne(query);
        res.send(result);
    })

    app.post('/products', async(req, res) => {
        const newProduct = req.body;
        const result = await productsCollection.insertOne(newProduct);
        res.send(result);
    })

    app.patch('/products/:id', async(req, res) => {
        const id = req.params.id;
        const updatedProduct = req.body;
        const query = {_id : new ObjectId(id)};
        const update = {
            $set: {
                name: updatedProduct.name,
                price: updatedProduct.price
            }
        }
        const options = {};
        const result = await productsCollection.updateOne(query, update, options);


    })

    app.delete('/products/:id', async(req,res)=> {
        const id = req.params.id;
        const query = {_id : new ObjectId(id)};
        const result = await productsCollection.deleteOne(query);
        res.send(result);

    })

  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);


app.listen(port, ()=> {
    console.log(`Samart server is running on port : ${port}`);
})

