import { EmbedBuilder, PermissionFlagsBits, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import AutoresponderConfig from '../../database/models/AutoresponderConfig.js';

export default {
  name: 'autoresponder',
  aliases: ['ar', 'autoresponse'],
  description: 'Manage auto-responder system',
  category: 'autoresponder',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await AutoresponderConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AutoresponderConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.automod} Auto-Responder System`)
        .setDescription('Automatically respond to specific triggers')
        .addFields(
          { name: `${emojis.settings} Total Responses`, value: `${config.responses.length}`, inline: true },
          { name: `${emojis.info} Status`, value: config.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`, inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`autoresponder add` - Add new response\n' +
                 '`autoresponder remove <trigger>` - Remove response\n' +
                 '`autoresponder list` - View all responses\n' +
                 '`autoresponder test <trigger>` - Test a response\n' +
                 '`autoresponder reset` - Reset all'
        });

      const buttons = createButtonRow(
        createButton('ar_add', 'Add Response', ButtonStyle.Success, emojis.plus),
        createButton('ar_list', 'View All', ButtonStyle.Primary, emojis.list),
        createButton('ar_toggle', config.enabled ? 'Disable' : 'Enable', config.enabled ? ButtonStyle.Danger : ButtonStyle.Success, emojis.settings)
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
      case 'test':
        return handleTest(message, args.slice(1), config);
      case 'reset':
        return handleReset(message, config);
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`autoresponder\` to see available options.`)
          ]
        });
    }
  }
};

async function handleAdd(message, args, config) {
  if (args.length < 2) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Usage: \`autoresponder add <trigger> <response>\``)
      ]
    });
  }

  const trigger = args[0].toLowerCase();
  const response = args.slice(1).join(' ');

  if (config.responses.some(r => r.trigger === trigger)) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} A response for **${trigger}** already exists.`)
      ]
    });
  }

  config.responses.push({
    trigger: trigger,
    response: response,
    createdBy: message.author.id,
    createdAt: new Date()
  });
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setTitle(`${emojis.success} Auto-Response Added`)
        .addFields(
          { name: 'Trigger', value: `\`${trigger}\``, inline: true },
          { name: 'Response', value: response, inline: false }
        )
        .setTimestamp()
    ]
  });
}

async function handleRemove(message, args, config) {
  if (!args[0]) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Usage: \`autoresponder remove <trigger>\``)
      ]
    });
  }

  const trigger = args[0].toLowerCase();
  const index = config.responses.findIndex(r => r.trigger === trigger);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No response found for **${trigger}**.`)
      ]
    });
  }

  config.responses.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Removed auto-response for **${trigger}**`)
        .setTimestamp()
    ]
  });
}

async function handleList(message, config) {
  if (config.responses.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No auto-responses configured.`)
      ]
    });
  }

  const responseList = config.responses.map((r, index) => 
    `**${index + 1}.** \`${r.trigger}\`\n└ ${r.response.substring(0, 100)}${r.response.length > 100 ? '...' : ''}`
  );

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Auto-Responses`)
    .setDescription(responseList.join('\n\n'))
    .setFooter({ text: `Total: ${config.responses.length} response(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleTest(message, args, config) {
  if (!args[0]) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Usage: \`autoresponder test <trigger>\``)
      ]
    });
  }

  const trigger = args.join(' ').toLowerCase();
  const response = config.responses.find(r => r.trigger === trigger);

  if (!response) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No response found for **${trigger}**.`)
      ]
    });
  }

  return message.reply({
    content: response.response
  });
}

async function handleReset(message, config) {
  config.responses = [];
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} All auto-responses have been reset.`)
        .setTimestamp()
    ]
  });
}
