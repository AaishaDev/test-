'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::solutions-testimonial-by-industry-data.solutions-testimonial-by-industry-data', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "button": {
                "populate": {}
          },
          "image": true,
          "logo": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "button": {
                "populate": {}
          },
          "image": true,
          "logo": true
    };

    return await super.findOne(ctx);
  },
}));
