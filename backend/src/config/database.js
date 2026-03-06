import mongoose from 'mongoose';

// Mongo connection is read from .env:
// MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<dbName>?retryWrites=true&w=majority
// or local MongoDB:
// MONGODB_URI=mongodb://127.0.0.1:27017/learning_backend
const connectDb = async () => {
    try {
        const conn = await mongoose.connect(`${process.env.MONGODB_URI}`)
        console.log(`DB is connected ${conn.connection.host}`);
    } catch (error){
        console.log(error);
        process.exit(1);
    }
}

export default connectDb;
