'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::mobile-app.mobile-app', () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {
            on: {
                  "mobile-app.mobile-app-hero-block": {
                        populate: {
                              image: {
                                    populate: {}
                              }
                        }
                  },
                  "layout.margin": {
                        populate: {}
                  },
                  "global.product-feature-block": {
                        populate: {
                              block_data: {
                                    populate: {
                                          button: {
                                                populate: {}
                                          },
                                          image: {
                                                populate: {}
                                          }     
                                    }
                              }
                        }     
                  },
                  "global.global-cta-graphic": {
                        populate: {
                              cta_graphic: {
                                    populate: {}
                              }
                        }
                  },
            }
      }
    };

    return await super.find(ctx);
  }
}));
