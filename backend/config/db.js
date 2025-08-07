import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.DATABASE_URL)
        console.log(`SUccesfully connected to MONGO DB`);
        
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1)
        
    }
};


export default connectDB;