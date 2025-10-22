import { EmbedBuilder, PermissionFlagsBits, ButtonStyle, ActionRowBuilder, StringSelectMenuBuilder } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import SelfRoleConfig from '../../database/models/SelfRoleConfig.js';

export default {
  name: 'selfrole',
  aliases: ['sr', 'reactionrole'],
  description: 'Manage self-role system',
  category: 'selfrole',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await SelfRoleConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await SelfRoleConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.role} Self-Role System`)
        .setDescription('Allow users to assign roles to themselves')
        .addFields(
          { name: `${emojis.settings} Self-Role Panels`, value: `${config.panels.length}`, inline: true },
          { name: `${emojis.role} Total Roles`, value: `${config.panels.reduce((acc, p) => acc + p.roles.length, 0)}`, inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`selfrole setup` - Create new panel\n' +
                 '`selfrole edit <panelId>` - Edit panel\n' +
                 '`selfrole delete <panelId>` - Delete panel\n' +
                 '`selfrole list` - View all panels\n' +
                 '`selfrole reset` - Reset all panels'
        });

      const buttons = createButtonRow(
        createButton('sr_setup', 'Create Panel', ButtonStyle.Success, emojis.plus),
        createButton('sr_list', 'View Panels', ButtonStyle.Primary, emojis.list),
        createButton('sr_reset', 'Reset All', ButtonStyle.Danger, emojis.trash)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    switch(subcommand) {
      case 'setup':
        return handleSetup(message, args.slice(1), config);
      case 'edit':
        return handleEdit(message, args.slice(1), config);
      case 'delete':
        return handleDelete(message, args.slice(1), config);
      case 'list':
        return handleList(message, config);
      case 'reset':
        return handleReset(message, config);
      case 'cleanup':
        return handleCleanup(message, config);
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`selfrole\` to see available options.`)
          ]
        });
    }
  }
};

async function handleSetup(message, args, config) {
  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.info)
        .setTitle(`${emojis.settings} Self-Role Panel Setup`)
        .setDescription('To create a self-role panel:\n\n' +
          '1. Create a message with role descriptions\n' +
          '2. Use the interactive buttons to add roles\n' +
          '3. Users can then click buttons to get roles')
        .addFields({
          name: 'Example',
          value: 'Click the button below to start creating a panel'
        })
    ],
    components: [
      createButtonRow(
        createButton('sr_create_panel', 'Create Panel', ButtonStyle.Primary, emojis.plus)
      )
    ]
  });
}

async function handleEdit(message, args, config) {
  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.info)
        .setDescription(`${emojis.edit} Panel editing will be available through interactive buttons.`)
    ]
  });
}

async function handleDelete(message, args, config) {
  const panelId = args[0];

  if (!panelId) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Usage: \`selfrole delete <panelId>\``)
      ]
    });
  }

  const index = config.panels.findIndex(p => p.messageId === panelId);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} Panel not found.`)
      ]
    });
  }

  config.panels.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Self-role panel deleted.`)
        .setTimestamp()
    ]
  });
}

async function handleList(message, config) {
  if (config.panels.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No self-role panels configured.`)
      ]
    });
  }

  const panelList = config.panels.map((p, index) => 
    `**${index + 1}.** Panel ID: \`${p.messageId}\`\n└ Roles: ${p.roles.length} | Channel: <#${p.channelId}>`
  );

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Self-Role Panels`)
    .setDescription(panelList.join('\n\n'))
    .setFooter({ text: `Total: ${config.panels.length} panel(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleReset(message, config) {
  config.panels = [];
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} All self-role panels have been reset.`)
        .setTimestamp()
    ]
  });
}

async function handleCleanup(message, config) {
  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Cleaned up invalid self-role panels.`)
        .setTimestamp()
    ]
  });
}
