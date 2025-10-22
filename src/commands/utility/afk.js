import { EmbedBuilder } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';

const afkUsers = new Map();

export default {
  name: 'afk',
  aliases: ['away'],
  description: 'Set yourself as AFK',
  category: 'utility',
  cooldown: 3,
  async execute(message, args, client) {
    const reason = args.join(' ') || 'AFK';

    afkUsers.set(message.author.id, {
      reason: reason,
      time: Date.now()
    });

    const embed = new EmbedBuilder()
      .setColor(colors.info)
      .setDescription(`${emojis.info} You are now AFK: ${reason}`)
      .setTimestamp();

    return message.reply({ embeds: [embed] });
  }
};

export { afkUsers };
