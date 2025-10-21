import { ClusterManager } from 'discord-hybrid-sharding';
import 'dotenv/config';
import logger from './utils/logger.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const manager = new ClusterManager(join(__dirname, 'bot.js'), {
  totalShards: process.env.SHARD_COUNT === 'auto' ? 'auto' : parseInt(process.env.SHARD_COUNT),
  totalClusters: process.env.CLUSTER_COUNT === 'auto' ? 'auto' : parseInt(process.env.CLUSTER_COUNT),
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
