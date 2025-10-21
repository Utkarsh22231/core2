import { createEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import { ButtonStyle } from 'discord.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'wouldyourather',
  description: 'Play would you rather',
  aliases: ['wyr'],
  category: 'fun',
  cooldown: 1000,
  async execute(client, message, args) {
    const questions = [
      { option1: 'Have the ability to fly', option2: 'Have the ability to be invisible' },
      { option1: 'Live without music', option2: 'Live without movies' },
      { option1: 'Be able to speak all languages', option2: 'Be able to talk to animals' },
      { option1: 'Have super strength', option2: 'Have super speed' },
      { option1: 'Time travel to the past', option2: 'Time travel to the future' },
      { option1: 'Be rich but ugly', option2: 'Be poor but attractive' },
      { option1: 'Live in space', option2: 'Live underwater' },
      { option1: 'Never use social media again', option2: 'Never watch a movie again' }
    ];

    const random = questions[Math.floor(Math.random() * questions.length)];

    const embed = createEmbed('fun', 'Would You Rather?',
      `${emojis.info} Choose one:\n\n` +
      `**A:** ${random.option1}\n` +
      `**B:** ${random.option2}`
    );

    const buttons = createButtonRow(
      createButton('wyr_a', 'Option A', ButtonStyle.Primary, '🇦'),
      createButton('wyr_b', 'Option B', ButtonStyle.Success, '🇧')
    );

    await message.reply({ embeds: [embed], components: [buttons] });
  }
};
