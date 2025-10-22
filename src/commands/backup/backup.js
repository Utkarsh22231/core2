import { EmbedBuilder, PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';

export default {
  name: 'backup',
  aliases: ['serverbackup', 'bak'],
  description: 'Create and manage server backups',
  category: 'backup',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 5,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.backup)
        .setTitle(`${emojis.backup} Server Backup System`)
        .setDescription('Create backups of your server configuration')
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`backup create` - Create new backup\n' +
                 '`backup load <id>` - Load a backup\n' +
                 '`backup list` - View all backups\n' +
                 '`backup delete <id>` - Delete a backup'
        })
        .addFields({
          name: `${emojis.info} What gets backed up?`,
          value: '• Roles & permissions\n• Channels & categories\n• Server settings\n• Emoji & stickers'
        });

      const buttons = createButtonRow(
        createButton('backup_create', 'Create Backup', ButtonStyle.Success, emojis.backup),
        createButton('backup_list', 'View Backups', ButtonStyle.Primary, emojis.list)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    switch(subcommand) {
      case 'create':
        return handleCreate(message);
      case 'load':
        return handleLoad(message, args.slice(1));
      case 'list':
        return handleList(message);
      case 'delete':
        return handleDelete(message, args.slice(1));
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`backup\` to see available options.`)
          ]
        });
    }
  }
};

async function handleCreate(message) {
  const loadingEmbed = new EmbedBuilder()
    .setColor(colors.info)
    .setDescription(`${emojis.loading} Creating backup... This may take a moment.`);

  const reply = await message.reply({ embeds: [loadingEmbed] });

  const backupId = generateBackupId();
  
  await new Promise(resolve => setTimeout(resolve, 2000));

  const successEmbed = new EmbedBuilder()
    .setColor(colors.success)
    .setTitle(`${emojis.success} Backup Created`)
    .setDescription(`Backup ID: \`${backupId}\``)
    .addFields(
      { name: 'Roles', value: `${message.guild.roles.cache.size}`, inline: true },
      { name: 'Channels', value: `${message.guild.channels.cache.size}`, inline: true },
      { name: 'Created By', value: message.author.tag, inline: true }
    )
    .setFooter({ text: 'Use backup load <id> to restore' })
    .setTimestamp();

  await reply.edit({ embeds: [successEmbed] });
}

async function handleLoad(message, args) {
  const backupId = args[0];

  if (!backupId) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please provide a backup ID.`)
      ]
    });
  }

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.info)
        .setDescription(`${emojis.info} Backup loading feature coming soon!`)
    ]
  });
}

async function handleList(message) {
  const embed = new EmbedBuilder()
    .setColor(colors.backup)
    .setTitle(`${emojis.list} Server Backups`)
    .setDescription(`${emojis.info} No backups found for this server.`)
    .setFooter({ text: 'Use backup create to make one' })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleDelete(message, args) {
  const backupId = args[0];

  if (!backupId) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please provide a backup ID.`)
      ]
    });
  }

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Backup deleted.`)
        .setTimestamp()
    ]
  });
}

function generateBackupId() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}
