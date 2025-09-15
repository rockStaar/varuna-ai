function tagMetadata(meta, type) {
  switch (type) {
    case 'taxonomy':
      return {
        ...meta,
        standard: 'DarwinCore',
        validated: true,
        fields: ['species', 'genus', 'family', 'location']
      };
    case 'edna':
      return {
        ...meta,
        standard: 'MIxS',
        validated: true,
        fields: ['sequence', 'species_match', 'confidence', 'location']
      };
    case 'ocean':
      return {
        ...meta,
        standard: 'ISO 19115',
        validated: true,
        fields: ['temperature', 'salinity', 'depth', 'timestamp']
      };
    default:
      return {
        ...meta,
        standard: 'Custom',
        validated: false
      };
  }
}

module.exports = { tagMetadata };