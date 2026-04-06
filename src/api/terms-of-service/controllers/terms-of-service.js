'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::terms-of-service.terms-of-service', () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {}
    };

    return await super.find(ctx);
  }
}));
