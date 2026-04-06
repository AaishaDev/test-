'use strict';

/**
 * solutions-single service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::solutions-single.solutions-single');
