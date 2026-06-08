const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function insertData() {
  await client.connect();
  const db = client.db("CaseStudies");

  await db.collection("watchHistory").insertMany([
    {
      movie: "Edge of Tomorrow",
      genre: "Sci-Fi",
      country: "USA",
      views: 15000,
      rating: 8.2,
      year: 2024
    },
    {
      movie: "Inception",
      genre: "Sci-Fi",
      country: "USA",
      views: 22000,
      rating: 8.8,
      year: 2024
    },
    {
      movie: "RRR",
      genre: "Action",
      country: "India",
      views: 18000,
      rating: 8.5,
      year: 2024
    },
    {
      movie: "Hit",
      genre: "Action",
      country: "India",
      views: 8000,
      rating: 8.8,
      year: 2024
    },
    {
      movie: "Avatar",
      genre: "Drama",
      country: "India",
      views: 23000,
      rating: 8.9,
      year: 2025
    }
  ]);

  console.log("Sample data inserted!");
  await client.close();
}

insertData();
