import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'cute',
  description: 'Check someone\'s cuteness level',
  category: 'fun',
  cooldown: 1000,
  async execute(client, message, args) {
    const user = message.mentions.users.first() || message.author;
    const cute = Math.floor(Math.random() * 101);

    let emoji = '😊';
    let bar = '█'.repeat(Math.floor(cute / 10)) + '░'.repeat(10 - Math.floor(cute / 10));

    const embed = createEmbed('fun', `${user.username}'s Cuteness`,
      `${emoji} **Cuteness Level:** ${cute}%\n` +
      `\`${bar}\``
    )
    .setThumbnail(user.displayAvatarURL());

    await message.reply({ embeds: [embed] });
  }
};
