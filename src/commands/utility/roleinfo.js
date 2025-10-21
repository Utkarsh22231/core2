import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'roleinfo',
  description: 'Display detailed role information',
  aliases: ['ri'],
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);

    if (!role) {
      return message.reply('Please mention a role or provide a role ID.');
    }

    const permissions = role.permissions.toArray().join(', ') || 'None';

    const embed = createEmbed('info', `${role.name} Information`)
      .addFields(
        { name: `${emojis.info} Role ID`, value: role.id, inline: true },
        { name: `${emojis.star} Color`, value: role.hexColor, inline: true },
        { name: `${emojis.user} Members`, value: `${role.members.size}`, inline: true },
        { name: `${emojis.calendar} Created`, value: `<t:${Math.floor(role.createdTimestamp / 1000)}:R>`, inline: true },
        { name: `${emojis.settings} Position`, value: `${role.position}`, inline: true },
        { name: `${emojis.settings} Mentionable`, value: role.mentionable ? 'Yes' : 'No', inline: true },
        { name: `${emojis.settings} Hoisted`, value: role.hoist ? 'Yes' : 'No', inline: true },
        { name: `${emojis.settings} Managed`, value: role.managed ? 'Yes' : 'No', inline: true },
        { name: `${emojis.shield} Permissions`, value: permissions.length > 1024 ? permissions.substring(0, 1021) + '...' : permissions, inline: false }
      )
      .setColor(role.color);

    await message.reply({ embeds: [embed] });
  }
};
