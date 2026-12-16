const mongoose = require('mongoose');

// Disable command buffering so requests never hang for 10 seconds if DB is reconnecting
mongoose.set('bufferCommands', false);

const DEFAULT_MONGO_URI =
  'mongodb+srv://nvelite1999_db_user:Wr7zDFi71AylCL2T@cluster0.m9ssex4.mongodb.net/nvelite?retryWrites=true&w=majority&appName=Cluster0';

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const uri = process.env.MONGODB_URI || DEFAULT_MONGO_URI;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 3000,
      })
      .then((m) => {
        console.log(`✅ MongoDB Connected successfully: ${m.connection.host}`);
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        console.error(`\n❌ MongoDB Connection Error: ${err.message}\n`);
        return null;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

module.exports = connectDB;
