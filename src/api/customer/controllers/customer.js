'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::customer.customer', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "customer_photo": true,
          "company_logo": true,
          "solutions": {
                "populate": {}
          },
          "performance_metrics_block": {
                "populate": {}
          },
          "media": true,
          "customer_headshot_large": true,
          "Video_Testimonial_block": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "customer_photo": true,
          "company_logo": true,
          "solutions": {
                "populate": {}
          },
          "performance_metrics_block": {
                "populate": {}
          },
          "media": true,
          "customer_headshot_large": true,
          "Video_Testimonial_block": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
