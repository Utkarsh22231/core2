import { ActionRowBuilder, ButtonBuilder, ButtonStyle, StringSelectMenuBuilder } from 'discord.js';

export function createButton(customId, label, style = ButtonStyle.Primary, emoji = null, disabled = false) {
  const button = new ButtonBuilder()
    .setCustomId(customId)
    .setLabel(label)
    .setStyle(style)
    .setDisabled(disabled);

  if (emoji) button.setEmoji(emoji);

  return button;
}

export function createLinkButton(url, label, emoji = null) {
  const button = new ButtonBuilder()
    .setURL(url)
    .setLabel(label)
    .setStyle(ButtonStyle.Link);

  if (emoji) button.setEmoji(emoji);

  return button;
}

export function createButtonRow(...buttons) {
  return new ActionRowBuilder().addComponents(...buttons);
}

export function createSelectMenu(customId, placeholder, options, minValues = 1, maxValues = 1) {
  return new StringSelectMenuBuilder()
    .setCustomId(customId)
    .setPlaceholder(placeholder)
    .setMinValues(minValues)
    .setMaxValues(maxValues)
    .addOptions(options);
}

export function createSelectMenuRow(selectMenu) {
  return new ActionRowBuilder().addComponents(selectMenu);
}
