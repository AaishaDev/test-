'use strict';

/**
 * customer-company service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::customer-company.customer-company');
