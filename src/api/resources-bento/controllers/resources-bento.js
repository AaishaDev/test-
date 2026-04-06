'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::resources-bento.resources-bento', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "Thumbnail": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "Thumbnail": true
    };

    return await super.findOne(ctx);
  },
}));
