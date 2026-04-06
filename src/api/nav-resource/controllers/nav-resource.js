'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::nav-resource.nav-resource', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "icon": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "icon": true
    };

    return await super.findOne(ctx);
  },
}));
