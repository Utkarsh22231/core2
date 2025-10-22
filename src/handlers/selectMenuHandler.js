import logger from '../utils/logger.js';

export async function handleSelectMenu(client, interaction) {
  try {
    const customId = interaction.customId;
    const values = interaction.values;
    
    const [action, ...params] = customId.split('_');

    switch(action) {
      case 'admin':
        await handleAdminSelect(interaction, params, values);
        break;
      case 'automod':
        await handleAutomodSelect(interaction, params, values);
        break;
      case 'ticket':
        await handleTicketSelect(interaction, params, values);
        break;
      case 'selfrole':
        await handleSelfRoleSelect(interaction, params, values);
        break;
      case 'welcome':
        await handleWelcomeSelect(interaction, params, values);
        break;
      case 'logs':
        await handleLogsSelect(interaction, params, values);
        break;
      case 'punishment':
        await handlePunishmentSelect(interaction, params, values);
        break;
      default:
        logger.warn(`Unknown select menu action: ${action}`);
        await interaction.reply({ 
          content: '⚠️ Unknown select menu interaction.', 
          ephemeral: true 
        });
    }
  } catch (error) {
    logger.error(`Select menu handler error: ${error.message}`);
    
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({ 
        content: '❌ An error occurred while processing this selection.', 
        ephemeral: true 
      }).catch(() => {});
    }
  }
}

async function handleAdminSelect(interaction, params, values) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Admin ${subAction} selected: ${values.join(', ')}`, 
    ephemeral: true 
  });
}

async function handleAutomodSelect(interaction, params, values) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Automod ${subAction} configured: ${values.join(', ')}`, 
    ephemeral: true 
  });
}

async function handleTicketSelect(interaction, params, values) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Ticket category selected: ${values[0]}`, 
    ephemeral: true 
  });
}

async function handleSelfRoleSelect(interaction, params, values) {
  await interaction.reply({ 
    content: `Self-role selected: ${values.join(', ')}`, 
    ephemeral: true 
  });
}

async function handleWelcomeSelect(interaction, params, values) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Welcome ${subAction} selected: ${values.join(', ')}`, 
    ephemeral: true 
  });
}

async function handleLogsSelect(interaction, params, values) {
  await interaction.reply({ 
    content: `Log type selected: ${values.join(', ')}`, 
    ephemeral: true 
  });
}

async function handlePunishmentSelect(interaction, params, values) {
  const selectedPunishment = values[0];
  
  await interaction.reply({ 
    content: `Punishment set to: ${selectedPunishment}`, 
    ephemeral: true 
  });
}
