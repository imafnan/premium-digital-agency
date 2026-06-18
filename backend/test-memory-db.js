const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

async function run() {
  console.log('Starting MongoMemoryServer...');
  try {
    const mongod = await MongoMemoryServer.create({
      binary: {
        version: '4.4.24',
      }
    });

    const uri = mongod.getUri();
    console.log(`MongoMemoryServer started at: ${uri}`);

    await mongoose.connect(uri);
    console.log('Mongoose connected successfully!');

    await mongoose.disconnect();
    console.log('Mongoose disconnected.');
    await mongod.stop();
    console.log('MongoMemoryServer stopped.');
  } catch (error) {
    console.error('Error starting MongoMemoryServer:', error);
  }
}

run();
