import { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } from 'discord.js';
import NoPrefixConfig from '../../database/models/NoPrefixConfig.js';
import AdminConfig from '../../database/models/AdminConfig.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import logger from '../../utils/logger.js';

const MASTER_IDS = process.env.MASTER_IDS ? process.env.MASTER_IDS.split(',') : [];

export default {
  name: 'noprefix',
  aliases: ['np', 'nopre'],
  description: 'Manage no-prefix permissions for users',
  usage: 'noprefix <add/remove/list> <user> [duration]',
  category: 'admin',
  cooldown: 3,
  async execute(message, args, client) {
    const isMaster = MASTER_IDS.includes(message.author.id);
    
    const adminConfig = await AdminConfig.findOne({ guildId: message.guild.id });
    const isAdmin = adminConfig?.admins?.includes(message.author.id) || 
                    adminConfig?.extraOwners?.includes(message.author.id) ||
                    message.member.permissions.has(PermissionFlagsBits.Administrator);
    
    if (!isMaster && !isAdmin) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} You must be a bot master or server admin to use this command.`)
        ]
      });
    }

    const subcommand = args[0]?.toLowerCase();

    if (!subcommand) {
      return sendHelpEmbed(message);
    }

    switch(subcommand) {
      case 'add':
        await handleAdd(message, args.slice(1), isMaster);
        break;
      case 'remove':
        await handleRemove(message, args.slice(1));
        break;
      case 'list':
        await handleList(message);
        break;
      case 'reset':
        await handleReset(message, isMaster);
        break;
      default:
        await sendHelpEmbed(message);
    }
  }
};

async function sendHelpEmbed(message) {
  const embed = new EmbedBuilder()
    .setColor(colors.primary)
    .setTitle(`${emojis.settings} No-Prefix Management`)
    .setDescription('Manage users who can use commands without prefix')
    .addFields(
      { 
        name: `${emojis.add} Add User`, 
        value: '`noprefix add <user> [duration]`\nDuration: 1h, 1d, 1w, lifetime (default)', 
        inline: false 
      },
      { 
        name: `${emojis.remove} Remove User`, 
        value: '`noprefix remove <user>`', 
        inline: false 
      },
      { 
        name: `${emojis.list} List Users`, 
        value: '`noprefix list`', 
        inline: false 
      },
      { 
        name: `${emojis.warning} Reset All`, 
        value: '`noprefix reset` (Masters only)', 
        inline: false 
      }
    )
    .setFooter({ text: 'Bot Master & Admin Command' });

  return message.reply({ embeds: [embed] });
}

async function handleAdd(message, args, isMaster) {
  const user = message.mentions.users.first() || 
               await message.client.users.fetch(args[0]).catch(() => null);

  if (!user) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
      ]
    });
  }

  const duration = args[1]?.toLowerCase() || 'lifetime';
  let expiresAt = null;
  let lifetime = true;

  if (duration !== 'lifetime') {
    const time = parseDuration(duration);
    if (!time) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.error)
            .setDescription(`${emojis.error} Invalid duration! Use: 1h, 1d, 1w, or lifetime`)
        ]
      });
    }
    expiresAt = new Date(Date.now() + time);
    lifetime = false;
  }

  try {
    await NoPrefixConfig.findOneAndUpdate(
      { guildId: message.guild.id, userId: user.id },
      {
        guildId: message.guild.id,
        userId: user.id,
        addedBy: message.author.id,
        addedAt: new Date(),
        expiresAt: expiresAt,
        lifetime: lifetime
      },
      { upsert: true, new: true }
    );

    const embed = new EmbedBuilder()
      .setColor(colors.success)
      .setDescription(`${emojis.success} **${user.tag}** can now use commands without prefix!`)
      .addFields(
        { name: 'Duration', value: lifetime ? '♾️ Lifetime' : `⏰ Until <t:${Math.floor(expiresAt.getTime() / 1000)}:R>`, inline: true },
        { name: 'Added By', value: `${message.author.tag}`, inline: true }
      )
      .setTimestamp();

    logger.info(`No-prefix added for ${user.tag} in ${message.guild.name} by ${message.author.tag}`);

    return message.reply({ embeds: [embed] });
  } catch (error) {
    logger.error(`Error adding no-prefix: ${error.message}`);
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Failed to add no-prefix permission.`)
      ]
    });
  }
}

async function handleRemove(message, args) {
  const user = message.mentions.users.first() || 
               await message.client.users.fetch(args[0]).catch(() => null);

  if (!user) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
      ]
    });
  }

  try {
    const result = await NoPrefixConfig.findOneAndDelete({
      guildId: message.guild.id,
      userId: user.id
    });

    if (!result) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.warning)
            .setDescription(`${emojis.warning} **${user.tag}** doesn't have no-prefix permissions.`)
        ]
      });
    }

    const embed = new EmbedBuilder()
      .setColor(colors.success)
      .setDescription(`${emojis.success} No-prefix removed from **${user.tag}**`)
      .setTimestamp();

    logger.info(`No-prefix removed for ${user.tag} in ${message.guild.name}`);

    return message.reply({ embeds: [embed] });
  } catch (error) {
    logger.error(`Error removing no-prefix: ${error.message}`);
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Failed to remove no-prefix permission.`)
      ]
    });
  }
}

async function handleList(message) {
  try {
    const noPrefixUsers = await NoPrefixConfig.find({ guildId: message.guild.id });

    if (noPrefixUsers.length === 0) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(colors.warning)
            .setDescription(`${emojis.warning} No users have no-prefix permissions in this server.`)
        ]
      });
    }

    const userList = await Promise.all(
      noPrefixUsers.map(async (entry, index) => {
        const user = await message.client.users.fetch(entry.userId).catch(() => null);
        const userName = user ? user.tag : `Unknown User (${entry.userId})`;
        const expiry = entry.lifetime ? '♾️ Lifetime' : `⏰ <t:${Math.floor(entry.expiresAt.getTime() / 1000)}:R>`;
        return `**${index + 1}.** ${userName}\n└ ${expiry}`;
      })
    );

    const embed = new EmbedBuilder()
      .setColor(colors.primary)
      .setTitle(`${emojis.list} No-Prefix Users`)
      .setDescription(userList.join('\n\n'))
      .setFooter({ text: `Total: ${noPrefixUsers.length} user(s)` })
      .setTimestamp();

    return message.reply({ embeds: [embed] });
  } catch (error) {
    logger.error(`Error listing no-prefix users: ${error.message}`);
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Failed to fetch no-prefix users.`)
      ]
    });
  }
}

async function handleReset(message, isMaster) {
  if (!isMaster) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Only bot masters can reset all no-prefix permissions.`)
      ]
    });
  }

  const confirmButton = new ButtonBuilder()
    .setCustomId('confirm_noprefix_reset')
    .setLabel('Confirm Reset')
    .setStyle(ButtonStyle.Danger);

  const cancelButton = new ButtonBuilder()
    .setCustomId('cancel')
    .setLabel('Cancel')
    .setStyle(ButtonStyle.Secondary);

  const row = new ActionRowBuilder().addComponents(confirmButton, cancelButton);

  const confirmEmbed = new EmbedBuilder()
    .setColor(colors.warning)
    .setTitle(`${emojis.warning} Confirm Reset`)
    .setDescription('⚠️ Are you sure you want to remove no-prefix from **all users** in this server?\nThis action cannot be undone!')
    .setFooter({ text: 'You have 30 seconds to confirm' });

  const reply = await message.reply({ embeds: [confirmEmbed], components: [row] });

  const collector = reply.createMessageComponentCollector({ 
    filter: i => i.user.id === message.author.id, 
    time: 30000 
  });

  collector.on('collect', async (interaction) => {
    if (interaction.customId === 'confirm_noprefix_reset') {
      try {
        const result = await NoPrefixConfig.deleteMany({ guildId: message.guild.id });

        const successEmbed = new EmbedBuilder()
          .setColor(colors.success)
          .setDescription(`${emojis.success} Reset complete! Removed no-prefix from **${result.deletedCount}** user(s).`)
          .setTimestamp();

        await interaction.update({ embeds: [successEmbed], components: [] });

        logger.info(`No-prefix reset in ${message.guild.name} by ${message.author.tag} - ${result.deletedCount} entries removed`);
      } catch (error) {
        logger.error(`Error resetting no-prefix: ${error.message}`);
        await interaction.update({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Failed to reset no-prefix permissions.`)
          ],
          components: []
        });
      }
    } else {
      await interaction.update({ 
        content: '❌ Reset cancelled.', 
        embeds: [], 
        components: [] 
      });
    }
    collector.stop();
  });

  collector.on('end', (collected) => {
    if (collected.size === 0) {
      reply.edit({ 
        content: '⏱️ Confirmation timed out.', 
        embeds: [], 
        components: [] 
      }).catch(() => {});
    }
  });
}

function parseDuration(duration) {
  const regex = /^(\d+)([hdw])$/;
  const match = duration.match(regex);
  
  if (!match) return null;
  
  const value = parseInt(match[1]);
  const unit = match[2];
  
  const multipliers = {
    'h': 60 * 60 * 1000,
    'd': 24 * 60 * 60 * 1000,
    'w': 7 * 24 * 60 * 60 * 1000
  };
  
  return value * multipliers[unit];
}
