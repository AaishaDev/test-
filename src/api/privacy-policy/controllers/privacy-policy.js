'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::privacy-policy.privacy-policy', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "cover_desktop": true,
          "cover_mobile": true,
          "components": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "cover_desktop": true,
          "cover_mobile": true,
          "components": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
