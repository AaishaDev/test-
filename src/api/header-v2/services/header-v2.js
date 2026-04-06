'use strict';

/**
 * header-v2 service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::header-v2.header-v2');
