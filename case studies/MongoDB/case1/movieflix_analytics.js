const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();

    const db = client.db("CaseStudies");
    const collection = db.collection("watchHistory");

    const pipeline = [
      { $match: { year: 2024 } },

      {
        $group: {
          _id: "$genre",
          totalViews: { $sum: "$views" },
          avgRating: { $avg: "$rating" }
        }
      },

      { $match: { totalViews: { $gt: 10000 } } },

      {
        $project: {
          _id: 0,
          genre: "$_id",
          totalViews: 1,
          avgRating: { $round: ["$avgRating", 1] }
        }
      }
    ];

    const result = await collection.aggregate(pipeline).toArray();

    console.log("MovieFlix Analytics Output:\n");
    console.log(result);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
}

run();
