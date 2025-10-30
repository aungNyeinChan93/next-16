import mongoose from 'mongoose'


const db_url = process.env.MONGODB_URI!
export async function connectMongoDB() {
    mongoose.connect(db_url)
        .then(() => console.log("✅ MongoDB connected"))
        .catch(err => console.error("❌ Connection error:", err));
};

