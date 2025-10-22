import { EmbedBuilder, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow, createLinkButton } from '../../utils/buttonBuilder.js';

export default {
  name: 'vote',
  description: 'Vote for the bot',
  category: 'utility',
  cooldown: 10,
  async execute(message, args, client) {
    const embed = new EmbedBuilder()
      .setColor(colors.primary)
      .setTitle(`${emojis.star} Vote for ${client.user.username}`)
      .setDescription(`Support us by voting!\nVoting helps us grow and reach more servers.`)
      .addFields({
        name: `${emojis.gift} Rewards`,
        value: '• Priority support\n• Special voter badge\n• Access to beta features'
      })
      .setThumbnail(client.user.displayAvatarURL())
      .setTimestamp();

    const buttons = createButtonRow(
      createLinkButton('https://top.gg/bot/' + client.user.id + '/vote', 'Vote on Top.gg', emojis.star),
      createLinkButton('https://discord.gg/support', 'Support Server', emojis.info)
    );

    return message.reply({ embeds: [embed], components: [buttons] });
  }
};
