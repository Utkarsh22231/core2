import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'iq',
  description: 'Check someone\'s IQ',
  category: 'fun',
  cooldown: 1000,
  async execute(client, message, args) {
    const user = message.mentions.users.first() || message.author;
    const iq = Math.floor(Math.random() * 200) + 1;

    let emoji = emojis.info;
    let description = 'Average Intelligence';

    if (iq < 70) {
      emoji = '🤔';
      description = 'Below Average';
    } else if (iq < 90) {
      emoji = '😐';
      description = 'Below Average';
    } else if (iq < 110) {
      emoji = '😊';
      description = 'Average Intelligence';
    } else if (iq < 130) {
      emoji = '🧠';
      description = 'Above Average';
    } else if (iq < 160) {
      emoji = '🤯';
      description = 'Genius Level';
    } else {
      emoji = '🌟';
      description = 'Extraordinary Genius';
    }

    const embed = createEmbed('fun', `${user.username}'s IQ`,
      `${emoji} **IQ Score:** ${iq}\n` +
      `${emojis.info} **Classification:** ${description}`
    );

    await message.reply({ embeds: [embed] });
  }
};
