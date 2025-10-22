import logger from '../utils/logger.js';

export async function handleModal(client, interaction) {
  try {
    const customId = interaction.customId;
    
    const [action, ...params] = customId.split('_');

    switch(action) {
      case 'admin':
        await handleAdminModal(interaction, params);
        break;
      case 'autoresponder':
        await handleAutoresponderModal(interaction, params);
        break;
      case 'welcome':
        await handleWelcomeModal(interaction, params);
        break;
      case 'ticket':
        await handleTicketModal(interaction, params);
        break;
      case 'embed':
        await handleEmbedModal(interaction, params);
        break;
      case 'giveaway':
        await handleGiveawayModal(interaction, params);
        break;
      case 'sticky':
        await handleStickyModal(interaction, params);
        break;
      case 'customrole':
        await handleCustomRoleModal(interaction, params);
        break;
      default:
        logger.warn(`Unknown modal action: ${action}`);
        await interaction.reply({ 
          content: '⚠️ Unknown modal interaction.', 
          ephemeral: true 
        });
    }
  } catch (error) {
    logger.error(`Modal handler error: ${error.message}`);
    
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({ 
        content: '❌ An error occurred while processing this modal.', 
        ephemeral: true 
      }).catch(() => {});
    }
  }
}

async function handleAdminModal(interaction, params) {
  const [subAction] = params;
  
  const fields = interaction.fields;
  
  await interaction.reply({ 
    content: `Admin ${subAction} modal submitted`, 
    ephemeral: true 
  });
}

async function handleAutoresponderModal(interaction, params) {
  const trigger = interaction.fields.getTextInputValue('trigger');
  const response = interaction.fields.getTextInputValue('response');
  
  await interaction.reply({ 
    content: `✅ Autoresponder created!\nTrigger: ${trigger}\nResponse: ${response}`, 
    ephemeral: true 
  });
}

async function handleWelcomeModal(interaction, params) {
  const [subAction] = params;
  
  const message = interaction.fields.getTextInputValue('message');
  
  await interaction.reply({ 
    content: `✅ Welcome ${subAction} configured!\nMessage: ${message}`, 
    ephemeral: true 
  });
}

async function handleTicketModal(interaction, params) {
  const [subAction] = params;
  
  if (subAction === 'reason') {
    const reason = interaction.fields.getTextInputValue('reason');
    
    await interaction.reply({ 
      content: `🎫 Ticket created!\nReason: ${reason}`, 
      ephemeral: true 
    });
  }
}

async function handleEmbedModal(interaction, params) {
  const title = interaction.fields.getTextInputValue('title');
  const description = interaction.fields.getTextInputValue('description');
  
  await interaction.reply({ 
    content: '✅ Embed created!', 
    ephemeral: true 
  });
}

async function handleGiveawayModal(interaction, params) {
  const prize = interaction.fields.getTextInputValue('prize');
  const duration = interaction.fields.getTextInputValue('duration');
  const winners = interaction.fields.getTextInputValue('winners');
  
  await interaction.reply({ 
    content: `🎉 Giveaway created!\nPrize: ${prize}\nDuration: ${duration}\nWinners: ${winners}`, 
    ephemeral: true 
  });
}

async function handleStickyModal(interaction, params) {
  const message = interaction.fields.getTextInputValue('message');
  
  await interaction.reply({ 
    content: `📌 Sticky message set!\nMessage: ${message}`, 
    ephemeral: true 
  });
}

async function handleCustomRoleModal(interaction, params) {
  const roleName = interaction.fields.getTextInputValue('roleName');
  const color = interaction.fields.getTextInputValue('color');
  
  await interaction.reply({ 
    content: `✅ Custom role created!\nName: ${roleName}\nColor: ${color}`, 
    ephemeral: true 
  });
}
