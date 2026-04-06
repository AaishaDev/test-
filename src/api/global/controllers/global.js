'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::global.global', () => ({
  async find(ctx) {
    ctx.query.populate = {
          nav_feature_highlight_image: {
            populate: {}
          },
          nav_resources_overview: {
            populate: {}
          },
          nav_company_overview: {
            populate: {}
          },
          nav_feature_highlight_button: {
            populate: {}
          }
    };

    return await super.find(ctx);
  }
}));
