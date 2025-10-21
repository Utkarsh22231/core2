const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m'
};

function timestamp() {
  return new Date().toLocaleString('en-US', {
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

export default {
  info(message) {
    console.log(`${colors.blue}[INFO]${colors.reset} ${colors.dim}[${timestamp()}]${colors.reset} ${message}`);
  },
  success(message) {
    console.log(`${colors.green}[SUCCESS]${colors.reset} ${colors.dim}[${timestamp()}]${colors.reset} ${message}`);
  },
  error(message) {
    console.log(`${colors.red}[ERROR]${colors.reset} ${colors.dim}[${timestamp()}]${colors.reset} ${message}`);
  },
  warn(message) {
    console.log(`${colors.yellow}[WARN]${colors.reset} ${colors.dim}[${timestamp()}]${colors.reset} ${message}`);
  },
  debug(message) {
    console.log(`${colors.magenta}[DEBUG]${colors.reset} ${colors.dim}[${timestamp()}]${colors.reset} ${message}`);
  },
  cluster(message) {
    console.log(`${colors.cyan}[CLUSTER]${colors.reset} ${colors.dim}[${timestamp()}]${colors.reset} ${message}`);
  }
};
