import dotenv from 'dotenv';
dotenv.config();

export default {
  token: process.env.TOKEN,
  mongoUri: process.env.MONGO_URI,
  prefix: process.env.PREFIX || '!',
  masterIds: process.env.MASTER_IDS?.split(',').filter(id => id.trim()) || [],
  clusterCount: process.env.CLUSTER_COUNT || '1',
  shardCount: process.env.SHARD_COUNT || '1',
  cooldowns: {
    default: 3000,
    admin: 5000,
    moderation: 2000,
    fun: 1000
  }
};
