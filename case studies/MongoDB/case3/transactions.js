const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function run() {
  await client.connect();
  console.log("Connected to MongoDB");

  const db = client.db("CaseStudies");
  const users = db.collection("users");
  const transactions = db.collection("transactions");

  const alice = await users.insertOne({
    name: "Alice",
    balance: 500
  });

  const bob = await users.insertOne({
    name: "Bob",
    balance: 300
  });

  console.log("Users created");

  const session = client.startSession();

  try {
        session.startTransaction();

        const amt = 100;

        const sender = await users.findOne(
            { _id: alice.insertedId },
            { session }
        );

        if (sender.balance < amt) {
            throw new Error("Insufficient balance");
        }

        await users.updateOne(
            {_id: alice.insertedId},
            {$inc:{ balance: -amt}},
            {session}
        );

        await users.updateOne(
            { _id: bob.insertedId },
            { $inc: { balance: amt } },
            { session }
        );

        await transactions.insertOne(
            {
                from: alice.insertedId,
                to: bob.insertedId,
                amount: amt,
                type: "transfer",
                status: "completed",
                date: new Date()
            },
            { session }
        );
        await session.commitTransaction();
        console.log("Transaction completed successfully");

    } catch (error) {
        console.error("Transaction failed:", error.message);
        await session.abortTransaction();
    } finally {
        await session.endSession();
        await client.close();
        console.log("Connection closed");
    }
}

run()