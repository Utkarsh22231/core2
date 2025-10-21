import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'truth',
  description: 'Get a random truth question',
  category: 'fun',
  cooldown: 1000,
  async execute(client, message, args) {
    const truths = [
      'What is your biggest fear?',
      'What is the most embarrassing thing you\'ve done?',
      'Have you ever cheated on a test?',
      'What is your biggest regret?',
      'Have you ever lied to your best friend?',
      'What is your biggest secret?',
      'Have you ever stolen anything?',
      'What is your guilty pleasure?',
      'Have you ever had a crush on a teacher?',
      'What is the worst thing you\'ve said about someone?'
    ];

    const random = truths[Math.floor(Math.random() * truths.length)];

    const embed = createEmbed('fun', 'Truth Question',
      `${emojis.info} ${random}`
    );

    await message.reply({ embeds: [embed] });
  }
};
