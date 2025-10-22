import { EmbedBuilder, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow, createLinkButton } from '../../utils/buttonBuilder.js';

export default {
  name: 'invite',
  aliases: ['inv', 'addbot'],
  description: 'Get the bot invite link',
  category: 'utility',
  cooldown: 5,
  async execute(message, args, client) {
    const inviteLink = `https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=8&scope=bot`;

    const embed = new EmbedBuilder()
      .setColor(colors.primary)
      .setTitle(`${emojis.link} Invite ${client.user.username}`)
      .setDescription(`Add ${client.user.username} to your server!`)
      .addFields(
        { name: `${emojis.shield} Permissions`, value: 'Administrator (recommended)', inline: true },
        { name: `${emojis.server} Servers`, value: `${client.guilds.cache.size}`, inline: true },
        { name: `${emojis.user} Users`, value: `${client.users.cache.size}`, inline: true }
      )
      .setThumbnail(client.user.displayAvatarURL())
      .setTimestamp();

    const buttons = createButtonRow(
      createLinkButton(inviteLink, 'Invite Bot', emojis.link),
      createLinkButton('https://discord.gg/support', 'Support Server', emojis.info)
    );

    return message.reply({ embeds: [embed], components: [buttons] });
  }
};
