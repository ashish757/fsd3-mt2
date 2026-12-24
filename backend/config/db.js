import mongoose from "mongoose";

const connectDb = async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    dbName: "CampusEventDB",
  });
  console.log("MongoDB connected");
};

export default connectDb;
