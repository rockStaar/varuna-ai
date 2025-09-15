const { mapTaxonomy } = require('./mapTaxonomy');
const { mapEDNA } = require('./mapEDNA');
const { mapOceanParams } = require('./mapOceanParams');

function mapToInternalSchema(row, type, name) {
  switch (type) {
    case 'taxonomy':
      return mapTaxonomy(row);
    case 'edna':
      return mapEDNA(row);
    case 'ocean':
      return mapOceanParams(row);
    default:
      return row;
  }
}

module.exports = { mapToInternalSchema };