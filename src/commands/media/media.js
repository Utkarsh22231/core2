import { EmbedBuilder, PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import MediaConfig from '../../database/models/MediaConfig.js';

export default {
  name: 'media',
  aliases: ['mediachannel'],
  description: 'Manage media-only channels',
  category: 'media',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await MediaConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await MediaConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.image} Media-Only Channels`)
        .setDescription('Restrict channels to media content only (images, videos, links)')
        .addFields(
          { name: `${emojis.channel} Media Channels`, value: `${config.mediaChannels.length}`, inline: true },
          { name: `${emojis.user} Whitelisted Users`, value: `${config.whitelistedUsers.length}`, inline: true },
          { name: `${emojis.role} Whitelisted Roles`, value: `${config.whitelistedRoles.length}`, inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`media channel add <channel>` - Add media channel\n' +
                 '`media channel remove <channel>` - Remove media channel\n' +
                 '`media channel list` - View all media channels\n' +
                 '`media whitelist user <user>` - Whitelist user\n' +
                 '`media whitelist role <role>` - Whitelist role'
        });

      const buttons = createButtonRow(
        createButton('media_add', 'Add Channel', ButtonStyle.Success, emojis.plus),
        createButton('media_list', 'View All', ButtonStyle.Primary, emojis.list),
        createButton('media_whitelist', 'Whitelist', ButtonStyle.Secondary, emojis.user)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    if (subcommand === 'channel') {
      const action = args[1]?.toLowerCase();
      
      if (action === 'add') {
        return handleChannelAdd(message, args.slice(2), config);
      } else if (action === 'remove') {
        return handleChannelRemove(message, args.slice(2), config);
      } else if (action === 'list') {
        return handleChannelList(message, config);
      } else if (action === 'reset') {
        return handleChannelReset(message, config);
      }
    } else if (subcommand === 'whitelist') {
      const type = args[1]?.toLowerCase();
      const action = args[2]?.toLowerCase();

      if (type === 'user') {
        if (action === 'add') {
          return handleWhitelistUserAdd(message, args.slice(3), config);
        } else if (action === 'remove') {
          return handleWhitelistUserRemove(message, args.slice(3), config);
        } else if (action === 'list') {
          return handleWhitelistUserList(message, config);
        }
      } else if (type === 'role') {
        if (action === 'add') {
          return handleWhitelistRoleAdd(message, args.slice(3), config);
        } else if (action === 'remove') {
          return handleWhitelistRoleRemove(message, args.slice(3), config);
        } else if (action === 'list') {
          return handleWhitelistRoleList(message, config);
        }
      }
    }

    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Unknown subcommand. Use \`media\` to see available options.`)
      ]
    });
  }
};

async function handleChannelAdd(message, args, config) {
  const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]);

  if (!channel) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please provide a valid channel.`)
      ]
    });
  }

  if (config.mediaChannels.includes(channel.id)) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} ${channel} is already a media channel.`)
      ]
    });
  }

  config.mediaChannels.push(channel.id);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} ${channel} is now a media-only channel!`)
        .setTimestamp()
    ]
  });
}

async function handleChannelRemove(message, args, config) {
  const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]);

  if (!channel) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please provide a valid channel.`)
      ]
    });
  }

  const index = config.mediaChannels.indexOf(channel.id);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} ${channel} is not a media channel.`)
      ]
    });
  }

  config.mediaChannels.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Removed media-only restriction from ${channel}`)
        .setTimestamp()
    ]
  });
}

async function handleChannelList(message, config) {
  if (config.mediaChannels.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No media channels configured.`)
      ]
    });
  }

  const channelList = config.mediaChannels.map((id, index) => `**${index + 1}.** <#${id}>`).join('\n');

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Media Channels`)
    .setDescription(channelList)
    .setFooter({ text: `Total: ${config.mediaChannels.length} channel(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleChannelReset(message, config) {
  config.mediaChannels = [];
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} All media channels have been reset.`)
        .setTimestamp()
    ]
  });
}

async function handleWhitelistUserAdd(message, args, config) {
  const user = message.mentions.users.first() || await message.client.users.fetch(args[0]).catch(() => null);

  if (!user) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
      ]
    });
  }

  if (config.whitelistedUsers.includes(user.id)) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} **${user.tag}** is already whitelisted.`)
      ]
    });
  }

  config.whitelistedUsers.push(user.id);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} **${user.tag}** can now send text in media channels.`)
        .setTimestamp()
    ]
  });
}

async function handleWhitelistUserRemove(message, args, config) {
  const user = message.mentions.users.first() || await message.client.users.fetch(args[0]).catch(() => null);

  if (!user) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
      ]
    });
  }

  const index = config.whitelistedUsers.indexOf(user.id);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} **${user.tag}** is not whitelisted.`)
      ]
    });
  }

  config.whitelistedUsers.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Removed whitelist from **${user.tag}**`)
        .setTimestamp()
    ]
  });
}

async function handleWhitelistUserList(message, config) {
  if (config.whitelistedUsers.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No whitelisted users.`)
      ]
    });
  }

  const userList = await Promise.all(
    config.whitelistedUsers.map(async (id, index) => {
      const user = await message.client.users.fetch(id).catch(() => null);
      return `**${index + 1}.** ${user ? user.tag : `Unknown (${id})`}`;
    })
  );

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Whitelisted Users`)
    .setDescription(userList.join('\n'))
    .setFooter({ text: `Total: ${config.whitelistedUsers.length} user(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleWhitelistRoleAdd(message, args, config) {
  const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);

  if (!role) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a role or provide a valid role ID.`)
      ]
    });
  }

  if (config.whitelistedRoles.includes(role.id)) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} ${role} is already whitelisted.`)
      ]
    });
  }

  config.whitelistedRoles.push(role.id);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} ${role} can now send text in media channels.`)
        .setTimestamp()
    ]
  });
}

async function handleWhitelistRoleRemove(message, args, config) {
  const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);

  if (!role) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a role or provide a valid role ID.`)
      ]
    });
  }

  const index = config.whitelistedRoles.indexOf(role.id);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} ${role} is not whitelisted.`)
      ]
    });
  }

  config.whitelistedRoles.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Removed whitelist from ${role}`)
        .setTimestamp()
    ]
  });
}

async function handleWhitelistRoleList(message, config) {
  if (config.whitelistedRoles.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No whitelisted roles.`)
      ]
    });
  }

  const roleList = config.whitelistedRoles.map((id, index) => `**${index + 1}.** <@&${id}>`).join('\n');

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Whitelisted Roles`)
    .setDescription(roleList)
    .setFooter({ text: `Total: ${config.whitelistedRoles.length} role(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}
