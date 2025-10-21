import { EmbedBuilder } from 'discord.js';
import colors from '../config/colors.js';
import emojis from '../config/emojis.js';

export function createEmbed(type = 'default', title, description) {
  const embed = new EmbedBuilder()
    .setColor(colors[type] || colors.default)
    .setTimestamp();

  if (title) embed.setTitle(title);
  if (description) embed.setDescription(description);

  return embed;
}

export function successEmbed(title, description) {
  return createEmbed('success', `${emojis.success} ${title}`, description);
}

export function errorEmbed(title, description) {
  return createEmbed('error', `${emojis.error} ${title}`, description);
}

export function warningEmbed(title, description) {
  return createEmbed('warning', `${emojis.warning} ${title}`, description);
}

export function infoEmbed(title, description) {
  return createEmbed('info', `${emojis.info} ${title}`, description);
}

export function loadingEmbed(title, description) {
  return createEmbed('info', `${emojis.loading} ${title}`, description);
}
