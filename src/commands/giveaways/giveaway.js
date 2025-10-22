import { PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { infoEmbed, successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import emojis from '../../config/emojis.js';
import GiveawayConfig from '../../database/models/GiveawayConfig.js';

export default {
  name: 'giveaway',
  aliases: ['gstart', 'gcreate'],
  description: 'Manage giveaways',
  category: 'giveaways',
  permissions: [PermissionFlagsBits.ManageGuild],
  cooldown: 3000,
  async execute(client, message, args) {
    const subcommand = args[0]?.toLowerCase();

    // Handle start subcommand
    if (subcommand === 'start') {
      const duration = args[1];
      const winners = parseInt(args[2]);
      const prize = args.slice(3).join(' ');

      if (!duration || !winners || !prize) {
        return message.reply({
          embeds: [errorEmbed('Invalid Arguments', 
            'Usage: `!giveaway start <duration> <winners> <prize>`\n' +
            'Example: `!giveaway start 1h 1 Discord Nitro`'
          )]
        });
      }

      return message.reply({
        embeds: [infoEmbed('Giveaway Created', 
          `${emojis.giveaway} Giveaway for **${prize}** will start soon!\n` +
          `Duration: ${duration}\nWinners: ${winners}`
        )]
      });
    }

    // Handle end subcommand
    if (subcommand === 'end') {
      const messageId = args[1];
      if (!messageId) {
        return message.reply({
          embeds: [errorEmbed('Missing Message ID', 'Usage: `!giveaway end <messageId>`')]
        });
      }

      return message.reply({
        embeds: [infoEmbed('Ending Giveaway', `Attempting to end giveaway ${messageId}...`)]
      });
    }

    // Handle reroll subcommand  
    if (subcommand === 'reroll') {
      const messageId = args[1];
      if (!messageId) {
        return message.reply({
          embeds: [errorEmbed('Missing Message ID', 'Usage: `!giveaway reroll <messageId>`')]
        });
      }

      return message.reply({
        embeds: [infoEmbed('Rerolling Giveaway', `Rerolling winners for giveaway ${messageId}...`)]
      });
    }

    // Default: show panel
    if (!subcommand) {
      const activeGiveaways = await GiveawayConfig.find({ 
        guildId: message.guild.id, 
        ended: false 
      });

      const endedGiveaways = await GiveawayConfig.find({ 
        guildId: message.guild.id, 
        ended: true 
      });

      const embed = infoEmbed('Giveaway System',
        `${emojis.giveaway} **Giveaway System**\n\n` +
        `**Active Giveaways:** ${activeGiveaways.length}\n` +
        `**Ended Giveaways:** ${endedGiveaways.length}\n` +
        `**Total Giveaways:** ${activeGiveaways.length + endedGiveaways.length}\n\n` +
        `**Commands:**\n` +
        `\`!giveaway start <duration> <winners> <prize>\` - Start giveaway\n` +
        `\`!giveaway end <messageId>\` - End giveaway early\n` +
        `\`!giveaway reroll <messageId>\` - Reroll winners\n` +
        `\`!giveaway list\` - List active giveaways\n\n` +
        `**Example:**\n` +
        `\`!giveaway start 1h 1 Nitro\``
      );

      const buttons = createButtonRow(
        createButton('giveaway_start', 'Start', ButtonStyle.Success, emojis.giveaway),
        createButton('giveaway_list', 'List', ButtonStyle.Primary, emojis.info),
        createButton('giveaway_end', 'End', ButtonStyle.Danger, emojis.cross)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    if (subcommand === 'list') {
      const giveaways = await GiveawayConfig.find({ 
        guildId: message.guild.id, 
        ended: false 
      });

      if (giveaways.length === 0) {
        return message.reply({ embeds: [infoEmbed('No Giveaways', 'There are no active giveaways.')] });
      }

      const list = giveaways.map((g, i) => 
        `${i + 1}. **${g.prize}** - <#${g.channelId}> (${g.participants.length} entries)`
      ).join('\n');

      const embed = infoEmbed('Active Giveaways', list);
      return message.reply({ embeds: [embed] });
    }
  }
};
