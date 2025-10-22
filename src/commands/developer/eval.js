import { createEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { isMaster } from '../../utils/permissionCheck.js';
import emojis from '../../config/emojis.js';
import { inspect } from 'util';

export default {
  name: 'eval',
  description: 'Evaluate JavaScript code (Master only)',
  category: 'developer',
  cooldown: 0,
  async execute(client, message, args) {
    if (!isMaster(message.author.id)) {
      return message.reply({ embeds: [errorEmbed('Access Denied', 'This command is only available to master users.')] });
    }

    const code = args.join(' ');

    if (!code) {
      return message.reply({ embeds: [errorEmbed('No Code', 'Please provide code to evaluate.')] });
    }

    try {
      let evaled = eval(code);

      if (typeof evaled !== 'string') {
        evaled = inspect(evaled, { depth: 0 });
      }

      if (evaled.length > 1900) {
        evaled = evaled.substring(0, 1900) + '...';
      }

      const embed = createEmbed('success', 'Evaluation Success',
        `\`\`\`js\n${evaled}\n\`\`\``
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      const embed = errorEmbed('Evaluation Error',
        `\`\`\`js\n${error.message}\n\`\`\``
      );

      await message.reply({ embeds: [embed] });
    }
  }
};
