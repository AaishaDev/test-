'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::competitor-new.competitor-new', () => ({
  async find(ctx) {
    ctx.query.populate = {
          components: {}
    };

    return await super.find(ctx);
  }
}));
