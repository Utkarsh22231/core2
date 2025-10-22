import { EmbedBuilder, PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import AutoNickConfig from '../../database/models/AutoNickConfig.js';

export default {
  name: 'autonick',
  aliases: ['autonickname', 'autoname'],
  description: 'Automatically set nicknames for new members',
  category: 'autonick',
  permissions: [PermissionFlagsBits.Administrator],
  botPermissions: [PermissionFlagsBits.ManageNicknames],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await AutoNickConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AutoNickConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.user} Auto-Nickname System`)
        .setDescription('Automatically set nicknames for new members')
        .addFields(
          { name: `${emojis.settings} Status`, value: config.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`, inline: true },
          { name: `${emojis.info} Format`, value: config.format || 'Not set', inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`autonick setup <format>` - Set nickname format\n' +
                 '`autonick config` - View configuration\n' +
                 '`autonick reset` - Reset auto-nickname\n\n' +
                 '**Format Variables:**\n' +
                 '`{username}` - User\'s Discord username\n' +
                 '`{tag}` - User\'s tag (#1234)\n' +
                 '`{number}` - Random number\n' +
                 '`{guild}` - Server name'
        });

      const buttons = createButtonRow(
        createButton('autonick_setup', 'Setup', ButtonStyle.Primary, emojis.settings),
        createButton('autonick_toggle', config.enabled ? 'Disable' : 'Enable', config.enabled ? ButtonStyle.Danger : ButtonStyle.Success),
        createButton('autonick_reset', 'Reset', ButtonStyle.Danger, emojis.trash)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    switch(subcommand) {
      case 'setup':
        return handleSetup(message, args.slice(1), config);
      case 'config':
        return handleConfig(message, config);
      case 'reset':
        return handleReset(message, config);
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`autonick\` to see available options.`)
          ]
        });
    }
  }
};

async function handleSetup(message, args, config) {
  const format = args.join(' ');

  if (!format) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please provide a nickname format.\n\nExample: \`autonick setup {username} | {guild}\``)
      ]
    });
  }

  config.format = format;
  config.enabled = true;
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setTitle(`${emojis.success} Auto-Nickname Configured`)
        .setDescription(`New members will be nicknamed:\n\`${format}\``)
        .addFields({
          name: 'Example',
          value: `User "JohnDoe#1234" would become: \`${format.replace('{username}', 'JohnDoe').replace('{tag}', '#1234').replace('{guild}', message.guild.name).replace('{number}', '1234')}\``
        })
        .setTimestamp()
    ]
  });
}

async function handleConfig(message, config) {
  const embed = new EmbedBuilder()
    .setColor(colors.info)
    .setTitle(`${emojis.settings} Auto-Nickname Configuration`)
    .addFields(
      { name: 'Status', value: config.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`, inline: true },
      { name: 'Format', value: `\`${config.format || 'Not set'}\``, inline: false }
    )
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleReset(message, config) {
  config.enabled = false;
  config.format = null;
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Auto-nickname system has been reset.`)
        .setTimestamp()
    ]
  });
}
