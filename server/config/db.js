import mongoose from "mongoose";

mongoose.set("strictQuery", true);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      autoIndex: true,
    });
    console.log("MongoDB Connected:", conn.connection.host);
  } catch (err) {
    console.error("Mongo connection error", err);
    process.exit(1);
  }
};

export default connectDB;
