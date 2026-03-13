import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

export async function dbConnection() {

  try {
    await client.connect();
    console.log("MongoDB Connected");
    const db = client.db("customer_db");
    return db; 

  } catch (err) {
    console.error("Error :", err);
  }
}