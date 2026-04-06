'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::industry-card.industry-card', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "industry_thumbnail": true,
          "button": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "industry_thumbnail": true,
          "button": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
