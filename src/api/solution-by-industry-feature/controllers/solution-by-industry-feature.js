'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::solution-by-industry-feature.solution-by-industry-feature', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "solutions_industry_category": {
                "populate": {}
          },
          "bullet_list": {
                "populate": {}
          },
          "image": true
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "solutions_industry_category": {
                "populate": {}
          },
          "bullet_list": {
                "populate": {}
          },
          "image": true
    };

    return await super.findOne(ctx);
  },
}));
