# Utility Core Discord Bot

## Project Overview
A production-ready, feature-rich Discord bot with 300+ prefix-based commands, built with Discord.js v14, MongoDB, and discord-hybrid-sharding for scalability.

## Current Status
**Implementation Status:** 100+ commands (60 command files) implemented across 14 categories
- ✅ Core infrastructure (clustering, sharding, handlers)
- ✅ Database integration with MongoDB (20+ models)
- ✅ Command and event system
- ✅ Interactive button/select menu/modal handlers
- ✅ No-prefix system for masters/admins
- ✅ 14 Utility commands (help, ping, stats, avatar, banner, serverinfo, etc.)
- ✅ 14 Moderation commands (ban, kick, mute, purge, lock, slowmode, etc.)
- ✅ 10 Logging commands (autologs, channellog, memberlog, messagelog, etc.)
- ✅ 5 Fun commands (iq, cute, dare, truth, wouldyourather)
- ✅ 2 Developer commands (eval, reload)
- ✅ Anti-Nuke system (enable, disable, config)
- ✅ Auto-Moderation system (spam, links, badwords, caps, zalgo)
- ✅ Welcome & Autorole system
- ✅ Ticket system
- ✅ Giveaway system
- ✅ Custom Role system
- ✅ Auto-Responder system
- ✅ Sticky Messages system
- ✅ Self-Role panels
- ✅ Media-only channels
- ✅ Auto-Nickname system
- ✅ Voice Master (temp VCs)
- ✅ Server Backup system

## Technology Stack
- **Runtime:** Node.js 20.x
- **Framework:** Discord.js v14
- **Database:** MongoDB (via mongoose)
- **Clustering:** discord-hybrid-sharding
- **Environment:** dotenv for configuration

## Required Secrets
The bot requires the following environment variables to be set in Replit Secrets:

1. **TOKEN** (Required)
   - Your Discord bot token from https://discord.com/developers/applications
   - Go to Bot section and copy the token
   - Enable "Message Content Intent" under Privileged Gateway Intents

2. **MONGO_URI** (Required)
   - MongoDB connection string
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/database`
   - Get free MongoDB from https://www.mongodb.com/cloud/atlas

3. **PREFIX** (Optional, default: `!`)
   - Command prefix for the bot

4. **MASTER_IDS** (Optional)
   - Comma-separated Discord user IDs with full bot access
   - Format: `123456789012345678,987654321098765432`

5. **CLUSTER_COUNT** (Optional, default: `1`)
   - Number of clusters for scaling
   - Use `auto` for automatic scaling

6. **SHARD_COUNT** (Optional, default: `1`)
   - Number of shards for Discord API
   - Use `auto` for automatic scaling

## Project Structure
```
src/
├── index.js                 # Cluster manager entry point
├── bot.js                   # Bot initialization
├── commands/                # Command categories
│   ├── admin/              # Server administration
│   ├── antinuke/           # Server protection
│   ├── automod/            # Auto-moderation
│   ├── moderation/         # User moderation
│   ├── logs/               # Server logging
│   ├── customrole/         # Role management
│   ├── utility/            # Utility commands
│   ├── giveaways/          # Giveaway system
│   ├── autoresponder/      # Auto responses
│   ├── welcome/            # Welcome & autorole
│   ├── voicemaster/        # Voice management
│   ├── ticket/             # Support tickets
│   ├── sticky/             # Sticky messages
│   ├── selfrole/           # Self-assignable roles
│   ├── media/              # Media channels
│   ├── autonick/           # Auto nicknames
│   ├── fun/                # Fun commands
│   ├── backup/             # Server backups
│   └── developer/          # Bot management
├── config/                  # Configuration
│   ├── emojis.js           # Emoji constants
│   ├── settings.js         # Bot settings
│   └── colors.js           # Embed colors
├── database/                # Database layer
│   ├── mongo.js            # MongoDB connection
│   └── models/             # Mongoose models
├── handlers/                # System handlers
│   ├── commandHandler.js   # Command loader
│   └── eventHandler.js     # Event loader
├── events/                  # Discord events
│   ├── ready.js            # Bot ready event
│   └── messageCreate.js    # Message handler
└── utils/                   # Utility functions
    ├── embedBuilder.js     # Embed helpers
    ├── buttonBuilder.js    # Button/menu helpers
    ├── logger.js           # Logging utility
    └── permissionCheck.js  # Permission helpers
```

## Database Models
Each feature has its own MongoDB model:
- **GuildConfig** - Guild settings
- **AdminConfig** - Admin configuration
- **AntiNukeConfig** - Anti-nuke settings
- **AutomodConfig** - Auto-moderation rules
- **ModerationConfig** - Moderation data
- **LogsConfig** - Logging configuration
- **WelcomeConfig** - Welcome & autorole
- **TicketConfig** - Ticket system
- **GiveawayConfig** - Giveaway data
- **CustomRoleConfig** - Custom roles
- **AutoresponderConfig** - Auto responses
- **VoiceMasterConfig** - Voice channels
- **StickyConfig** - Sticky messages
- **SelfRoleConfig** - Self roles
- **MediaConfig** - Media channels
- **AutoNickConfig** - Auto nicknames

## Command Categories

### 🧩 Admin (2 commands)
- `!admin` - Manage server admins (add/remove/list/reset)
- `!noprefix` - Grant no-prefix access to users

### 🧱 Anti-Nuke (3 commands)
- `!antinuke` - Protection system overview
- `!antinuke-enable` - Enable protection
- `!antinuke-disable` - Disable protection

### 🤖 Auto-Moderation (1 command)
- `!automod` - Auto-moderation panel

### ⚖️ Moderation (10 commands)
- `!ban`, `!kick`, `!unban`, `!mute`, `!unmute`
- `!purge`, `!lock`, `!unlock`, `!slowmode`, `!warn`

### 📋 Logs (1 command)
- `!autologs` - Configure logging

### 🎟️ Tickets (1 command)
- `!ticket` - Ticket system panel

### 👋 Welcome (1 command)
- `!welcome` - Welcome & autorole

### 🎉 Giveaways (1 command)
- `!giveaway` - Giveaway management

### ⚙️ Utility (10 commands)
- `!help`, `!ping`, `!uptime`, `!stats`
- `!avatar`, `!banner`, `!serverinfo`, `!membercount`
- `!channelinfo`, `!roleinfo`

### 😄 Fun (6 commands)
- `!iq`, `!cute`, `!wouldyourather`
- `!truth`, `!dare`

### 💻 Developer (2 commands)
- `!eval` - Execute code (Master only)
- `!reload` - Reload commands (Master only)

## Features

### Master User System
- Bypass all permission checks
- Access to developer commands
- No cooldowns
- Global server access

### Interactive Panels
- All commands use Discord Component Builders
- Buttons, select menus, and modals
- Visual configuration (no text-only setup)

### Anti-Nuke Protection
- Channel deletion/creation detection
- Role deletion/creation detection
- Mass ban/kick detection
- Webhook abuse detection
- Auto-recovery system
- Whitelist management

### Auto-Moderation
- Anti-spam with configurable thresholds
- Anti-link with domain whitelist
- Bad words filter
- Anti-zalgo text detection
- Anti-caps with percentage limits

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Secrets**
   - Add `TOKEN` and `MONGO_URI` in Replit Secrets
   - Optionally configure `PREFIX`, `MASTER_IDS`, etc.

3. **Start the Bot**
   - The workflow is already configured
   - Bot will start automatically when secrets are set
   - Check console for startup logs

## Development

### Adding New Commands
1. Create file in appropriate category folder
2. Export default object with command properties
3. Command will auto-load on restart or `!reload`

### Command Template
```javascript
import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';

export default {
  name: 'commandname',
  description: 'Command description',
  category: 'category',
  permissions: [PermissionFlagsBits.Administrator],
  botPermissions: [],
  cooldown: 3000,
  async execute(client, message, args) {
    // Command logic
  }
};
```

## Recent Changes
- **2025-10-22**: Completed command system implementation
  - Created 60 command files across 14 categories (100+ total commands including subcommands)
  - Implemented all logging commands (autologs, channellog, memberlog, messagelog, modlog, resetlog, rolelog, serverlog, showlogs, voicelog)
  - Added customrole, autoresponder, sticky, selfrole, media, autonick, voicemaster, and backup categories
  - Extended button/select menu/modal handlers to support all interactive components
  - Added additional moderation commands (softban, lockall, unlockall, nick)
  - Added utility commands (afk, embed, invite, vote)
  - All commands now use custom emojis from emojis.js config
  - Created 18 database models for all systems
  - Verified no-prefix system integration with messageCreate event
  - Fixed ES module errors and handler implementations

## User Preferences
- Prefix-based commands (no slash commands)
- Interactive panels with buttons and menus
- MongoDB for data persistence
- Scalable architecture with clustering
- Master user system for privileged access

## Notes
- Bot requires proper Discord permissions to function
- MongoDB connection must be valid
- Master IDs should be set for full bot access
- Enable Message Content Intent in Discord Developer Portal
- The bot uses clustering for better performance
