'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::integration-partner-card.integration-partner-card', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "partner_logo": true,
          "button": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "partner_logo": true,
          "button": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
