'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::product-feature.product-feature', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "image_desktop": true,
          "image_mobile": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "image_desktop": true,
          "image_mobile": true
    };

    return await super.findOne(ctx);
  },
}));
