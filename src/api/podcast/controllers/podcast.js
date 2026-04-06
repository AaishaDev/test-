'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::podcast.podcast', () => ({
  async find(ctx) {
    ctx.query.populate = {
          image: {
            populate: {}
          }
    };

    return await super.find(ctx);
  }
}));
