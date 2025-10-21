import settings from '../config/settings.js';

export function isMaster(userId) {
  return settings.masterIds.includes(userId);
}

export function hasPermission(member, permission) {
  return member.permissions.has(permission);
}

export function isAdmin(member) {
  return member.permissions.has('Administrator') || isMaster(member.id);
}

export function canModerate(member, target) {
  if (isMaster(member.id)) return true;
  if (isMaster(target.id)) return false;

  return member.roles.highest.position > target.roles.highest.position;
}

export function checkBotPermissions(guild, permissions) {
  const botMember = guild.members.me;
  const missing = [];

  for (const permission of permissions) {
    if (!botMember.permissions.has(permission)) {
      missing.push(permission);
    }
  }

  return { has: missing.length === 0, missing };
}
