import { ClusterManager } from 'discord-hybrid-sharding';
import 'dotenv/config';
import logger from './utils/logger.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

if (!process.env.TOKEN) {
  logger.error('Missing required environment variable: TOKEN');
  logger.error('Please add your Discord bot token using the Secrets tool in Replit');
  process.exit(1);
}

if (!process.env.MONGO_URI) {
  logger.error('Missing required environment variable: MONGO_URI');
  logger.error('Please add your MongoDB connection string using the Secrets tool in Replit');
  process.exit(1);
}

const shardCount = process.env.SHARD_COUNT === 'auto' ? 'auto' : (parseInt(process.env.SHARD_COUNT) || 1);
const clusterCount = process.env.CLUSTER_COUNT === 'auto' ? 'auto' : (parseInt(process.env.CLUSTER_COUNT) || 1);

const manager = new ClusterManager(join(__dirname, 'bot.js'), {
  totalShards: shardCount,
  totalClusters: clusterCount,
  shardsPerClusters: 2,
  mode: 'process',
  token: process.env.TOKEN,
});

manager.on('clusterCreate', cluster => {
  logger.cluster(`Cluster ${cluster.id} launched`);

  cluster.on('ready', () => {
    logger.cluster(`Cluster ${cluster.id} is ready`);
  });

  cluster.on('error', (error) => {
    logger.error(`Cluster ${cluster.id} error: ${error.message}`);
  });

  cluster.on('death', () => {
    logger.warn(`Cluster ${cluster.id} died`);
  });
});

manager.spawn({ timeout: -1 }).catch((error) => {
  logger.error(`Failed to spawn clusters: ${error.message}`);
});

process.on('SIGINT', async () => {
  logger.info('Received SIGINT, shutting down gracefully...');
  await manager.broadcastEval('this.destroy()');
  process.exit(0);
});
