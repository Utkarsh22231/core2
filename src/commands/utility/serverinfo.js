import { createEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'serverinfo',
  description: 'Display detailed server information',
  aliases: ['si', 'guildinfo'],
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const { guild } = message;

    const embed = createEmbed('info', `${guild.name} Information`)
      .setThumbnail(guild.iconURL({ dynamic: true, size: 1024 }))
      .addFields(
        { name: `${emojis.info} Server ID`, value: guild.id, inline: true },
        { name: `${emojis.crown} Owner`, value: `<@${guild.ownerId}>`, inline: true },
        { name: `${emojis.calendar} Created`, value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
        { name: `${emojis.user} Members`, value: `${guild.memberCount}`, inline: true },
        { name: `${emojis.channel} Channels`, value: `${guild.channels.cache.size}`, inline: true },
        { name: `${emojis.role} Roles`, value: `${guild.roles.cache.size}`, inline: true },
        { name: `${emojis.star} Boosts`, value: `Level ${guild.premiumTier} (${guild.premiumSubscriptionCount} boosts)`, inline: true },
        { name: `${emojis.settings} Verification`, value: guild.verificationLevel.toString(), inline: true },
        { name: `${emojis.info} Description`, value: guild.description || 'No description', inline: false }
      );

    if (guild.banner) {
      embed.setImage(guild.bannerURL({ size: 1024 }));
    }

    await message.reply({ embeds: [embed] });
  }
};
