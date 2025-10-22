import { EmbedBuilder, PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import StickyConfig from '../../database/models/StickyConfig.js';

export default {
  name: 'sticky',
  aliases: ['stickymsg', 'stickymessage'],
  description: 'Manage sticky messages in channels',
  category: 'sticky',
  permissions: [PermissionFlagsBits.ManageMessages],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await StickyConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await StickyConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.pin} Sticky Message System`)
        .setDescription('Pin a message to always stay at the bottom of a channel')
        .addFields(
          { name: `${emojis.settings} Active Sticky Messages`, value: `${config.stickyMessages.length}`, inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`sticky add <channel> <message>` - Add sticky message\n' +
                 '`sticky remove <channel>` - Remove sticky message\n' +
                 '`sticky list` - View all sticky messages\n' +
                 '`sticky reset` - Remove all sticky messages'
        });

      const buttons = createButtonRow(
        createButton('sticky_add', 'Add Sticky', ButtonStyle.Success, emojis.plus),
        createButton('sticky_list', 'View All', ButtonStyle.Primary, emojis.list),
        createButton('sticky_reset', 'Reset', ButtonStyle.Danger, emojis.trash)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    switch(subcommand) {
      case 'add':
        return handleAdd(message, args.slice(1), config);
      case 'remove':
        return handleRemove(message, args.slice(1), config);
      case 'list':
        return handleList(message, config);
      case 'reset':
        return handleReset(message, config);
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`sticky\` to see available options.`)
          ]
        });
    }
  }
};

async function handleAdd(message, args, config) {
  const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]) || message.channel;
  const stickyMessage = args.slice(channel === message.channel ? 0 : 1).join(' ');

  if (!stickyMessage) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Usage: \`sticky add <channel> <message>\``)
      ]
    });
  }

  if (config.stickyMessages.some(sm => sm.channelId === channel.id)) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} ${channel} already has a sticky message. Remove it first.`)
      ]
    });
  }

  config.stickyMessages.push({
    channelId: channel.id,
    message: stickyMessage,
    lastMessageId: null,
    createdBy: message.author.id,
    createdAt: new Date()
  });
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setTitle(`${emojis.success} Sticky Message Added`)
        .setDescription(`Channel: ${channel}\nMessage: ${stickyMessage}`)
        .setTimestamp()
    ]
  });
}

async function handleRemove(message, args, config) {
  const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]) || message.channel;

  const index = config.stickyMessages.findIndex(sm => sm.channelId === channel.id);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} ${channel} doesn't have a sticky message.`)
      ]
    });
  }

  config.stickyMessages.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Removed sticky message from ${channel}`)
        .setTimestamp()
    ]
  });
}

async function handleList(message, config) {
  if (config.stickyMessages.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No sticky messages configured.`)
      ]
    });
  }

  const stickyList = config.stickyMessages.map((sm, index) => {
    const msg = sm.message.substring(0, 100);
    return `**${index + 1}.** <#${sm.channelId}>\n└ ${msg}${sm.message.length > 100 ? '...' : ''}`;
  });

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Sticky Messages`)
    .setDescription(stickyList.join('\n\n'))
    .setFooter({ text: `Total: ${config.stickyMessages.length} sticky message(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleReset(message, config) {
  config.stickyMessages = [];
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} All sticky messages have been removed.`)
        .setTimestamp()
    ]
  });
}
