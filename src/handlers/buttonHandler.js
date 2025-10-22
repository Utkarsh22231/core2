import logger from '../utils/logger.js';

export async function handleButton(client, interaction) {
  try {
    const customId = interaction.customId;
    
    const [action, ...params] = customId.split('_');

    switch(action) {
      case 'admin':
        await handleAdminButtons(interaction, params);
        break;
      case 'antinuke':
        await handleAntiNukeButtons(interaction, params);
        break;
      case 'automod':
        await handleAutomodButtons(interaction, params);
        break;
      case 'ticket':
        await handleTicketButtons(interaction, params);
        break;
      case 'welcome':
        await handleWelcomeButtons(interaction, params);
        break;
      case 'giveaway':
        await handleGiveawayButtons(interaction, params);
        break;
      case 'verify':
        await handleVerifyButtons(interaction, params);
        break;
      case 'pagination':
        await handlePaginationButtons(interaction, params);
        break;
      case 'confirm':
        await handleConfirmButtons(interaction, params);
        break;
      case 'cancel':
        await interaction.update({ 
          content: '❌ Action cancelled.', 
          components: [], 
          embeds: [] 
        });
        break;
      default:
        logger.warn(`Unknown button action: ${action}`);
        await interaction.reply({ 
          content: '⚠️ Unknown button interaction.', 
          ephemeral: true 
        });
    }
  } catch (error) {
    logger.error(`Button handler error: ${error.message}`);
    
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({ 
        content: '❌ An error occurred while processing this button.', 
        ephemeral: true 
      }).catch(() => {});
    }
  }
}

async function handleAdminButtons(interaction, params) {
  const [subAction] = params;
  
  switch(subAction) {
    case 'add':
      await interaction.reply({ content: 'Admin add button clicked', ephemeral: true });
      break;
    case 'remove':
      await interaction.reply({ content: 'Admin remove button clicked', ephemeral: true });
      break;
    default:
      await interaction.reply({ content: 'Unknown admin action', ephemeral: true });
  }
}

async function handleAntiNukeButtons(interaction, params) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Anti-nuke ${subAction} button clicked`, 
    ephemeral: true 
  });
}

async function handleAutomodButtons(interaction, params) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Automod ${subAction} button clicked`, 
    ephemeral: true 
  });
}

async function handleTicketButtons(interaction, params) {
  const [subAction] = params;
  
  if (subAction === 'create') {
    await interaction.reply({ 
      content: '🎫 Creating your ticket...', 
      ephemeral: true 
    });
  } else if (subAction === 'close') {
    await interaction.reply({ 
      content: '🔒 Closing ticket...', 
      ephemeral: true 
    });
  }
}

async function handleWelcomeButtons(interaction, params) {
  const [subAction] = params;
  
  await interaction.reply({ 
    content: `Welcome ${subAction} button clicked`, 
    ephemeral: true 
  });
}

async function handleGiveawayButtons(interaction, params) {
  const [subAction] = params;
  
  if (subAction === 'enter') {
    await interaction.reply({ 
      content: '🎉 You have entered the giveaway!', 
      ephemeral: true 
    });
  }
}

async function handleVerifyButtons(interaction, params) {
  await interaction.reply({ 
    content: '✅ Verification button clicked', 
    ephemeral: true 
  });
}

async function handlePaginationButtons(interaction, params) {
  const [direction, page] = params;
  
  await interaction.update({ 
    content: `Page ${page} - ${direction}`, 
    components: [] 
  });
}

async function handleConfirmButtons(interaction, params) {
  const [action] = params;
  
  await interaction.update({ 
    content: `✅ ${action} confirmed!`, 
    components: [], 
    embeds: [] 
  });
}
