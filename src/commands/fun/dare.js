import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'dare',
  description: 'Get a random dare',
  category: 'fun',
  cooldown: 1000,
  async execute(client, message, args) {
    const dares = [
      'Do 10 pushups',
      'Send a message in all caps for the next 10 minutes',
      'Change your nickname to something embarrassing',
      'Sing a song in voice chat',
      'Do your best impression of someone in the server',
      'Tell a joke',
      'Share your most embarrassing photo',
      'Let someone else send a message from your account',
      'React to every message in this channel for the next 5 minutes',
      'Send a compliment to everyone in the server'
    ];

    const random = dares[Math.floor(Math.random() * dares.length)];

    const embed = createEmbed('fun', 'Dare Challenge',
      `${emojis.fire} ${random}`
    );

    await message.reply({ embeds: [embed] });
  }
};
