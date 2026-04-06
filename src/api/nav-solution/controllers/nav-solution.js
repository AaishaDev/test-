'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::nav-solution.nav-solution', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "icon": true,
          "pageurl": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "icon": true,
          "pageurl": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
