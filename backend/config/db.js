import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    // On essaie de se connecter à MongoDB avec l'URL dans la variable d'environnement MONGO_URI
    const connMongo = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${connMongo.connection.host}`);
  } catch (error) {
    console.log(`Error db: ${error.message}`);
    process.exit(1); // 1 code means exit withi failure, 0 means success
  }
};
