import { dbName } from "../constant.js";
import mongoose from "mongoose";

export const databaseConnect = async () => {
  try {
    const dbConnect = await mongoose.connect(
      `${process.env.DATABASE_URL}/${dbName}`,
    );
    console.log(dbConnect.connection.host);
    return dbConnect;
  } catch (error) {
    console.log("databaseConnection::error::", error);
    process.exit(1);
  }
};
