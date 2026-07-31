import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://tylerPriest:tyler1234@ac-fywmuo6-shard-00-00.4ayu0d6.mongodb.net:27017,ac-fywmuo6-shard-00-01.4ayu0d6.mongodb.net:27017,ac-fywmuo6-shard-00-02.4ayu0d6.mongodb.net:27017/?ssl=true&replicaSet=atlas-yrvefg-shard-0&authSource=admin&appName=Cluster0/QuickBite_Online_Food';
        await mongoose.connect(uri);
        console.log("DB Connected");
    } catch (error) {
        console.error("DB connection failed:", error.message);
    }
};