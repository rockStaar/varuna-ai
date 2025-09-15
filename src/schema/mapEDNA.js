function mapEDNA(row) {
  return {
    domain: "edna",
    sequence: row.sequence || null,
    species_match: row.species_match || null,
    confidence: row.confidence || null,
    location: row.location || null,
    depth: row.depth || null
  };
}

module.exports = { mapEDNA };