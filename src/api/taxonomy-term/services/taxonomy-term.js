'use strict';

/**
 * taxonomy-term service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::taxonomy-term.taxonomy-term');
