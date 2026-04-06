'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::footer.footer', () => ({
  async find(ctx) {
    ctx.query.populate = {
      logo: true,
      location_icon: true,
      product: { populate: {} },
      company: { populate: {} },
      features: { populate: {} },
      solutions: { populate: {} },
      resources: { populate: {} },
      socials: { populate: {
        image: {
          populate: {}
        }
      } },
      phones: { populate: {} },
      comparisons: { populate: {} },
      cta_background_image: { populate: {} },
    };

    return await super.find(ctx);
  },
}));
