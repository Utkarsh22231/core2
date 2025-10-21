import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'purge',
  description: 'Delete multiple messages',
  aliases: ['clear', 'clean'],
  category: 'moderation',
  permissions: [PermissionFlagsBits.ManageMessages],
  botPermissions: [PermissionFlagsBits.ManageMessages],
  cooldown: 2000,
  async execute(client, message, args) {
    const amount = parseInt(args[0]);

    if (isNaN(amount) || amount < 1 || amount > 100) {
      return message.reply({ embeds: [errorEmbed('Invalid Amount', 'Please provide a number between 1 and 100.')] });
    }

    try {
      const deleted = await message.channel.bulkDelete(amount + 1, true);

      const embed = successEmbed('Messages Deleted',
        `${emojis.success} Successfully deleted ${deleted.size - 1} messages.`
      );

      const reply = await message.channel.send({ embeds: [embed] });

      setTimeout(() => reply.delete().catch(() => {}), 5000);
    } catch (error) {
      await message.reply({ embeds: [errorEmbed('Purge Failed', 'Messages older than 14 days cannot be bulk deleted.')] });
    }
  }
};
