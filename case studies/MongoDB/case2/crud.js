const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("CaseStudies");
    const collection = db.collection("products");

    const insert = await collection.insertOne({
        name: "Tofu Buddha Bowl",
        cuisine: "Asian",
        price: 9.5,
        tags: ["vegan", "gluten-free"],
        available: true
    });

    console.log("Inserted:", insert.insertedId);

    const vegan = await collection.find(
      {
        tags: "vegan",
        price: { $lt: 12 }
      },
      { name: 1, price: 1, _id: 0 }  
    ).toArray();

    console.log("Vegan dishes under $12:");
    console.log(vegan);


    const update = await collection.updateOne(
        { name: "Tofu Buddha Bowl"},
        { 
            $set: { "price": 10 } ,
            $push: {tags: "popular"}
        }
    );

    console.log("Updated documents:", update.modifiedCount);

    const deleted = await collection.deleteOne({
      name: "Old Special Soup"
    });

    console.log("Deleted documents:", deleted.deletedCount);
  }
  catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
    console.log("MongoDB connection closed");
  }
}

run();