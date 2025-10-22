import { EmbedBuilder, PermissionFlagsBits, ButtonStyle, ChannelType } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import VoiceMasterConfig from '../../database/models/VoiceMasterConfig.js';

export default {
  name: 'voicemaster',
  aliases: ['vm', 'vc'],
  description: 'Manage voice master system - create temporary voice channels',
  category: 'voicemaster',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await VoiceMasterConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await VoiceMasterConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.voice} Voice Master System`)
        .setDescription('Allow users to create and manage temporary voice channels')
        .addFields(
          { name: `${emojis.settings} Status`, value: config.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`, inline: true },
          { name: `${emojis.channel} Join Channel`, value: config.joinChannelId ? `<#${config.joinChannelId}>` : 'Not set', inline: true },
          { name: `${emojis.voice} Active VCs`, value: `${config.activeChannels.length}`, inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`voicemaster setup <channel>` - Set join channel\n' +
                 '`voicemaster list` - View active VCs\n' +
                 '`voicemaster reset` - Reset system'
        });

      const buttons = createButtonRow(
        createButton('vm_setup', 'Setup', ButtonStyle.Primary, emojis.settings),
        createButton('vm_list', 'View VCs', ButtonStyle.Secondary, emojis.list),
        createButton('vm_reset', 'Reset', ButtonStyle.Danger, emojis.trash)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    switch(subcommand) {
      case 'setup':
        return handleSetup(message, args.slice(1), config);
      case 'list':
        return handleList(message, config);
      case 'reset':
        return handleReset(message, config);
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`voicemaster\` to see available options.`)
          ]
        });
    }
  }
};

async function handleSetup(message, args, config) {
  const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]);

  if (!channel || channel.type !== ChannelType.GuildVoice) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please provide a valid voice channel.`)
      ]
    });
  }

  config.joinChannelId = channel.id;
  config.enabled = true;
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setTitle(`${emojis.success} Voice Master Configured`)
        .setDescription(`Users joining ${channel} will create their own temporary voice channel!`)
        .setTimestamp()
    ]
  });
}

async function handleList(message, config) {
  if (config.activeChannels.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No active temporary voice channels.`)
      ]
    });
  }

  const channelList = config.activeChannels.map((ch, index) => 
    `**${index + 1}.** <#${ch.channelId}> - Owner: <@${ch.ownerId}>`
  ).join('\n');

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Active Voice Channels`)
    .setDescription(channelList)
    .setFooter({ text: `Total: ${config.activeChannels.length} channel(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleReset(message, config) {
  config.enabled = false;
  config.joinChannelId = null;
  config.activeChannels = [];
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Voice master system has been reset.`)
        .setTimestamp()
    ]
  });
}
