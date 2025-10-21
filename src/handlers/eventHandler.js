import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import logger from '../utils/logger.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function loadEvents(client) {
  const eventsPath = join(__dirname, '../events');
  const files = readdirSync(eventsPath).filter(file => file.endsWith('.js'));

  let totalEvents = 0;

  for (const file of files) {
    try {
      const filePath = join(eventsPath, file);
      const event = await import(`file://${filePath}`);

      if (event.default) {
        const eventName = event.default.name || file.split('.')[0];

        if (event.default.once) {
          client.once(eventName, (...args) => event.default.execute(client, ...args));
        } else {
          client.on(eventName, (...args) => event.default.execute(client, ...args));
        }

        totalEvents++;
      }
    } catch (error) {
      logger.error(`Failed to load event ${file}: ${error.message}`);
    }
  }

  logger.success(`Loaded ${totalEvents} events`);
}
