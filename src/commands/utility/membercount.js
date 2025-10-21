import { infoEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'membercount',
  description: 'Display server member statistics',
  aliases: ['mc', 'members'],
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const { guild } = message;

    await guild.members.fetch();

    const total = guild.memberCount;
    const humans = guild.members.cache.filter(m => !m.user.bot).size;
    const bots = guild.members.cache.filter(m => m.user.bot).size;
    const online = guild.members.cache.filter(m => m.presence?.status === 'online').size;
    const idle = guild.members.cache.filter(m => m.presence?.status === 'idle').size;
    const dnd = guild.members.cache.filter(m => m.presence?.status === 'dnd').size;
    const offline = guild.members.cache.filter(m => !m.presence || m.presence.status === 'offline').size;

    const embed = infoEmbed('Member Count',
      `${emojis.user} **Total Members:** ${total}\n` +
      `${emojis.user} **Humans:** ${humans}\n` +
      `${emojis.automod} **Bots:** ${bots}\n\n` +
      `${emojis.online} **Online:** ${online}\n` +
      `${emojis.idle} **Idle:** ${idle}\n` +
      `${emojis.dnd} **DND:** ${dnd}\n` +
      `${emojis.offline} **Offline:** ${offline}`
    );

    await message.reply({ embeds: [embed] });
  }
};
