import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { isMaster } from '../../utils/permissionCheck.js';
import { loadCommands } from '../../handlers/commandHandler.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'reload',
  description: 'Reload all commands (Master only)',
  category: 'developer',
  cooldown: 0,
  async execute(client, message, args) {
    if (!isMaster(message.author.id)) {
      return message.reply({ embeds: [errorEmbed('Access Denied', 'This command is only available to master users.')] });
    }

    try {
      await loadCommands(client);

      const embed = successEmbed('Commands Reloaded',
        `${emojis.success} Successfully reloaded ${client.commands.size} commands.`
      );

      await message.reply({ embeds: [embed] });
    } catch (error) {
      const embed = errorEmbed('Reload Failed',
        `Failed to reload commands: ${error.message}`
      );

      await message.reply({ embeds: [embed] });
    }
  }
};
