import app from './app.js';
import { config } from './config/index.js';
import mongoose from 'mongoose';

const startServer = async () => {
  try {
    await mongoose.connect(config.mongo.uri);

    console.log('################################################');
    console.log('#####      MongoDB Connected!          #######');
    console.log('################################################');

    app.listen(config.port, () => {
      console.log(`
      ################################################
      🛡️  Server listening on port: ${config.port} 🛡️ 
      ################################################
      `);
    });
  } catch (err) {
    console.error('Error starting server:', err);
    process.exit(1);
  }
};

startServer();