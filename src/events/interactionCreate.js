import { handleButton } from '../handlers/buttonHandler.js';
import { handleSelectMenu } from '../handlers/selectMenuHandler.js';
import { handleModal } from '../handlers/modalHandler.js';
import logger from '../utils/logger.js';

export default {
  name: 'interactionCreate',
  async execute(client, interaction) {
    try {
      if (interaction.isButton()) {
        await handleButton(client, interaction);
      } else if (interaction.isStringSelectMenu()) {
        await handleSelectMenu(client, interaction);
      } else if (interaction.isModalSubmit()) {
        await handleModal(client, interaction);
      } else if (interaction.isCommand()) {
        logger.warn('Slash command received but bot is prefix-only');
      }
    } catch (error) {
      logger.error(`Interaction handler error: ${error.message}`);
      
      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({ 
          content: '❌ An error occurred while processing this interaction.', 
          ephemeral: true 
        }).catch(() => {});
      }
    }
  }
};
