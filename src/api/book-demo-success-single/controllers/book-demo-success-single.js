'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::book-demo-success-single.book-demo-success-single', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "components": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "components": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
