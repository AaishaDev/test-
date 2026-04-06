'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::customer-story-slider.customer-story-slider', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "globalslides": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "globalslides": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
