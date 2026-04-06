'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::product-feature-tab.product-feature-tab', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "feature_image": true,
          "button": {
                "populate": {}
          },
          "feature_icon": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "feature_image": true,
          "button": {
                "populate": {}
          },
          "feature_icon": true
    };

    return await super.findOne(ctx);
  },
}));
