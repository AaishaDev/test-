'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::solutions-testimonial-by-industry.solutions-testimonial-by-industry', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "button_1": {
                "populate": {}
          },
          "button_2": {
                "populate": {}
          },
          "image": true,
          "logo": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "button_1": {
                "populate": {}
          },
          "button_2": {
                "populate": {}
          },
          "image": true,
          "logo": true
    };

    return await super.findOne(ctx);
  },
}));
