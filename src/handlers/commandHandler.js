import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function loadCommands(client) {
  client.commands = new Map();
  client.cooldowns = new Map();

  const commandsPath = join(__dirname, '../commands');
  const categories = readdirSync(commandsPath);

  let totalCommands = 0;

  for (const category of categories) {
    const categoryPath = join(commandsPath, category);
    const files = readdirSync(categoryPath).filter(file => file.endsWith('.js'));

    for (const file of files) {
      try {
        const filePath = join(categoryPath, file);
        const command = await import(`file://${filePath}`);

        if (command.default && command.default.name) {
          client.commands.set(command.default.name, command.default);

          if (command.default.aliases) {
            command.default.aliases.forEach(alias => {
              client.commands.set(alias, command.default);
            });
          }

          totalCommands++;
        }
      } catch (error) {
        logger.error(`Failed to load command ${file}: ${error.message}`);
      }
    }
  }

  logger.success(`Loaded ${totalCommands} commands from ${categories.length} categories`);
}
