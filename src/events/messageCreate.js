import settings from '../config/settings.js';
import { isMaster } from '../utils/permissionCheck.js';
import { errorEmbed } from '../utils/embedBuilder.js';
import GuildConfig from '../database/models/GuildConfig.js';
import CommandConfig from '../database/models/CommandConfig.js';
import NoPrefixConfig from '../database/models/NoPrefixConfig.js';

const cooldowns = new Map();

export default {
  name: 'messageCreate',
  async execute(client, message) {
    if (message.author.bot || !message.guild) return;

    let guildConfig = await GuildConfig.findOne({ guildId: message.guild.id });
    if (!guildConfig) {
      guildConfig = await GuildConfig.create({ guildId: message.guild.id });
    }

    const prefix = guildConfig.prefix || settings.prefix;
    
    const noPrefixConfig = await NoPrefixConfig.findOne({ 
      guildId: message.guild.id, 
      userId: message.author.id 
    });
    
    const hasNoPrefix = noPrefixConfig && (
      noPrefixConfig.lifetime || 
      (noPrefixConfig.expiresAt && noPrefixConfig.expiresAt > new Date())
    );
    
    let args, commandName;
    
    if (hasNoPrefix && !message.content.startsWith(prefix)) {
      args = message.content.trim().split(/ +/);
      commandName = args.shift().toLowerCase();
    } else if (message.content.startsWith(prefix)) {
      args = message.content.slice(prefix.length).trim().split(/ +/);
      commandName = args.shift().toLowerCase();
    } else {
      return;
    }

    const command = client.commands.get(commandName);
    if (!command) return;

    const commandConfig = await CommandConfig.findOne({ guildId: message.guild.id });

    if (commandConfig?.disabledCommands.some(c => c.name === command.name)) {
      return message.reply({ embeds: [errorEmbed('Command Disabled', 'This command is disabled in this server.')] });
    }

    if (command.permissions && !isMaster(message.author.id)) {
      const missingPerms = command.permissions.filter(perm => !message.member.permissions.has(perm));

      if (missingPerms.length > 0) {
        return message.reply({
          embeds: [errorEmbed('Missing Permissions', `You need: ${missingPerms.join(', ')}`)]
        });
      }
    }

    if (command.botPermissions) {
      const missingPerms = command.botPermissions.filter(perm => !message.guild.members.me.permissions.has(perm));

      if (missingPerms.length > 0) {
        return message.reply({
          embeds: [errorEmbed('Bot Missing Permissions', `I need: ${missingPerms.join(', ')}`)]
        });
      }
    }

    if (!isMaster(message.author.id)) {
      const cooldownAmount = command.cooldown || settings.cooldowns.default;
      const userCooldowns = cooldowns.get(message.author.id) || new Map();
      const now = Date.now();
      const cooldownExpiration = userCooldowns.get(command.name);

      if (cooldownExpiration && now < cooldownExpiration) {
        const timeLeft = ((cooldownExpiration - now) / 1000).toFixed(1);
        return message.reply({
          embeds: [errorEmbed('Cooldown', `Please wait ${timeLeft}s before using this command again.`)],
          ephemeral: true
        });
      }

      userCooldowns.set(command.name, now + cooldownAmount);
      cooldowns.set(message.author.id, userCooldowns);

      setTimeout(() => {
        userCooldowns.delete(command.name);
        if (userCooldowns.size === 0) cooldowns.delete(message.author.id);
      }, cooldownAmount);
    }

    try {
      await command.execute(message, args, client);
    } catch (error) {
      console.error(`Error executing command ${command.name}:`, error);
      message.reply({
        embeds: [errorEmbed('Command Error', 'There was an error executing this command.')]
      }).catch(() => {});
    }
  }
};
