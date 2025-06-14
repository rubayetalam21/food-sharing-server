require('dotenv').config();
const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ho2c24q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const uri = "mongodb+srv://rubayetalam21:<db_password>@cluster0.ho2c24q.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        //await client.connect();


        const foodCollection = client.db('foodSharing').collection('foods');

        const requestCollection = client.db('foodSharing').collection('requests');

        // ✅ Get all food requests (e.g., for My Requests page)
        // app.get('/requests', async (req, res) => {
        //     const result = await requestCollection.find().toArray();
        //     res.send(result);
        // });

        app.get('/requests', async (req, res) => {
            const email = req.query.email;

            let query = {};
            if (email) {
                query = { userEmail: email }; // 🟢 match logged-in user
            }

            const result = await requestCollection.find(query).toArray();
            res.send(result);
        });




        // ✅ Submit a food request
        app.post('/requests', async (req, res) => {
            const requestData = req.body;

            // Step 1: Save the request
            const insertResult = await requestCollection.insertOne({
                ...requestData,
                requestDate: new Date(),
                status: 'requested', // for tracking within requests collection
            });

            // Step 2: Update food status in 'foods' collection
            const updateResult = await foodCollection.updateOne(
                { _id: new ObjectId(requestData.foodId) },
                { $set: { status: 'requested' } }
            );

            res.send({
                success: true,
                insertedRequest: insertResult,
                foodUpdated: updateResult.modifiedCount === 1
            });
        });

        // ✅ (Optional) Update food status manually
        app.patch('/foods/:id', async (req, res) => {
            const id = req.params.id;
            const { status } = req.body;

            const result = await foodCollection.updateOne(
                { _id: new ObjectId(id) },
                { $set: { status: status } }
            );

            res.send(result);
        });


        app.get('/foods', async (req, res) => {

            const result = await foodCollection.find().toArray();
            res.send(result);
        });

        app.get('/foods/user', async (req, res) => {
            const email = req.query.email;

            console.log("Manage Foods: " + email)
            if (!email) {
                return res.status(400).send({ error: 'Email query is required' });
            }

            let query = {};
            if (email) {
                query = { donorEmail: email }; // 🟢 match logged-in user
            }


            const foods = await foodCollection.find(query).toArray();
            console.log("Foods:" + foods)
            res.send(foods);
        });




        app.get('/foods/user/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const group = await foodCollection.findOne(query);
            res.send(group);
        });

        app.post('/foods', async (req, res) => {
            const newFood = req.body;
            console.log(newFood);
            const result = await foodCollection.insertOne(newFood);
            res.send(result);
        })

        // ✅ Update a food item
        app.put('/foods/:id', async (req, res) => {
            const id = req.params.id;
            const updatedData = req.body;

            const result = await foodCollection.updateOne(
                { _id: new ObjectId(id) },
                { $set: updatedData }
            );

            res.send(result);
        });



        // ✅ Delete a food
        app.delete('/foods/:id', async (req, res) => {
            const id = req.params.id;

            const result = await foodCollection.deleteOne({ _id: new ObjectId(id) });
            res.send(result);
        });


        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);



app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})