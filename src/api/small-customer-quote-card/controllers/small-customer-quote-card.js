'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::small-customer-quote-card.small-customer-quote-card', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          "customer_logo": true,
          "third_party_verification_logo": true,
          "small_customer_quotes_tag": {
                "populate": {}
          }
    };

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate =     {
          "customer_logo": true,
          "third_party_verification_logo": true,
          "small_customer_quotes_tag": {
                "populate": {}
          }
    };

    return await super.findOne(ctx);
  },
}));
