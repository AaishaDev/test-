'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::webinar.webinar', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "image": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "image": true
    };

    return await super.findOne(ctx);
  },
}));
