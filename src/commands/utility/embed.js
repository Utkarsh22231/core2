import { EmbedBuilder, PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';

export default {
  name: 'embed',
  aliases: ['embedcreate', 'createembed'],
  description: 'Create a custom embed message',
  category: 'utility',
  permissions: [PermissionFlagsBits.ManageMessages],
  cooldown: 3,
  async execute(message, args, client) {
    const helpEmbed = new EmbedBuilder()
      .setColor(colors.utility)
      .setTitle(`${emojis.mail} Embed Creator`)
      .setDescription('Create beautiful custom embed messages')
      .addFields({
        name: 'Usage',
        value: '`embed <title> | <description> | <color>`\n\n**Example:**\n`embed Welcome! | Thanks for joining | #5865F2`'
      })
      .addFields({
        name: `${emojis.info} Color Options`,
        value: 'Use hex codes (#5865F2) or color names (red, blue, green)'
      });

    if (args.length === 0) {
      const buttons = createButtonRow(
        createButton('embed_create', 'Create Embed', ButtonStyle.Primary, emojis.plus)
      );

      return message.reply({ embeds: [helpEmbed], components: [buttons] });
    }

    const content = args.join(' ');
    const parts = content.split('|').map(p => p.trim());

    const title = parts[0] || 'Embed Title';
    const description = parts[1] || 'Embed Description';
    const color = parts[2] || colors.primary;

    const customEmbed = new EmbedBuilder()
      .setTitle(title)
      .setDescription(description)
      .setColor(color)
      .setFooter({ text: `Created by ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
      .setTimestamp();

    try {
      await message.channel.send({ embeds: [customEmbed] });
      await message.delete().catch(() => {});
    } catch (error) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} Failed to create embed: ${error.message}`)
        ]
      });
    }
  }
};
