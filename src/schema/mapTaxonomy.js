function mapTaxonomy(row) {
  return {
    domain: "taxonomy",
    species: row.species || row.Species || null,
    genus: row.genus || row.Genus || null,
    family: row.family || row.Family || null,
    location: row.location || row.Location || null,
    source: row.source || null
  };
}

module.exports = { mapTaxonomy };