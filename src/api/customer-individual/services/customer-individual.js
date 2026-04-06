'use strict';

/**
 * customer-individual service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::customer-individual.customer-individual');
