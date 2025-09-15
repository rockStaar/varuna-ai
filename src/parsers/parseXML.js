const fs = require('fs/promises');
const { XMLParser } = require('fast-xml-parser');

async function parseXML(filePath) {
  const raw = await fs.readFile(filePath, 'utf-8');
  const parser = new XMLParser({ ignoreAttributes: false });
  const parsed = parser.parse(raw);

  // Flatten or extract rows depending on structure
  const rows = Array.isArray(parsed.root?.record)
    ? parsed.root.record
    : [parsed.root?.record || parsed];

  return rows;
}

module.exports = { parseXML };