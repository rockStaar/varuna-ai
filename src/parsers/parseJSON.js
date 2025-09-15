const fs = require('fs/promises');

async function parseJSON(filePath) {
  const raw = await fs.readFile(filePath, 'utf-8');
  const data = JSON.parse(raw);
  return Array.isArray(data) ? data : [data];
}

module.exports = { parseJSON };