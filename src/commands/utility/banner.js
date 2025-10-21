import { createEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import { ButtonStyle } from 'discord.js';

export default {
  name: 'banner',
  description: 'Display user or server banner',
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const subcommand = args[0]?.toLowerCase();

    if (subcommand === 'server') {
      if (!message.guild.banner) {
        return message.reply({ embeds: [errorEmbed('No Banner', 'This server does not have a banner.')] });
      }

      const bannerURL = message.guild.bannerURL({ size: 4096 });

      const embed = createEmbed('info', `${message.guild.name}'s Banner`)
        .setImage(bannerURL);

      const buttons = createButtonRow(
        createButton('banner_download', 'Download', ButtonStyle.Link).setURL(bannerURL)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    const user = message.mentions.users.first() || message.author;
    const fetchedUser = await user.fetch();

    if (!fetchedUser.banner) {
      return message.reply({ embeds: [errorEmbed('No Banner', 'This user does not have a banner.')] });
    }

    const bannerURL = fetchedUser.bannerURL({ size: 4096 });

    const embed = createEmbed('info', `${user.username}'s Banner`)
      .setImage(bannerURL);

    const buttons = createButtonRow(
      createButton('banner_download', 'Download', ButtonStyle.Link).setURL(bannerURL)
    );

    await message.reply({ embeds: [embed], components: [buttons] });
  }
};
