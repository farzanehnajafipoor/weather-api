import { AppDataSource } from './data-source';
import { config } from './config';
import app from './app';

async function start() {
  try {
    await AppDataSource.initialize();
    app.listen(config.port, () => {
      console.log(`🚀 Server running on http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
