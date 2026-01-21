import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGOURL);
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log("Failed To Connect To Database", error);
  }
};

export default connectToDatabase;
