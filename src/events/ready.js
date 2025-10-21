import logger from '../utils/logger.js';
import { ActivityType } from 'discord.js';

export default {
  name: 'ready',
  once: true,
  execute(client) {
    logger.success(`Bot is ready! Logged in as ${client.user.tag}`);
    logger.info(`Serving ${client.guilds.cache.size} guilds with ${client.users.cache.size} users`);

    client.user.setPresence({
      activities: [{
        name: 'Utility Core | !help',
        type: ActivityType.Playing
      }],
      status: 'online'
    });

    setInterval(() => {
      const activities = [
        { name: `${client.guilds.cache.size} servers | !help`, type: ActivityType.Watching },
        { name: 'Utility Core | !help', type: ActivityType.Playing },
        { name: `${client.users.cache.size} users | !help`, type: ActivityType.Watching }
      ];

      const activity = activities[Math.floor(Math.random() * activities.length)];
      client.user.setActivity(activity);
    }, 60000);
  }
};
