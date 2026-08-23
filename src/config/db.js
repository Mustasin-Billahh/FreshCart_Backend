import mongoose from "mongoose";

const connectDB = () => {
  try {
    mongoose.connect(process.env.MONGODB_URI);

    console.log("SUCCESSFULLY CONNECTED TO MONGODB");
  } catch (error) {
    console.log("ERROR TO CONNECT WITH MongoDBCollectionNamespace", error);
  }
};

export default connectDB;
