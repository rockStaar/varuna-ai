function mapOceanParams(row) {
  return {
    domain: "ocean",
    temperature: row.temperature || null,
    salinity: row.salinity || null,
    depth: row.depth || null,
    location: row.location || null,
    timestamp: row.timestamp || null
  };
}

module.exports = { mapOceanParams };