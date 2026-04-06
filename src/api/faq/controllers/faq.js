'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::faq.faq', () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {
            on: {
                  "faq.hero-block-without-image": {
                        populate: {}
                  },
                  "layout.margin": {
                        populate: {}
                  },
                  "faq.small-faq-block": {
                        populate: {
                              faqs: {
                                    populate: {}
                              }
                        }
                  },
                  "faq.content-cta-block": {
                        populate: {
                              button: {
                                    populate: {}
                              },
                              image: {
                                    populate: {}
                              }
                        }
                  },
                  "resources.select-latest-article": {
                        populate: {
                              select_lastest_blogs: {
                                    populate: {
                                          featured_image: {
                                                populate: {}
                                          },
                                          seo: {
                                                populate: {}
                                          },
                                          editor: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  'global.global-cta-graphic': { 
                        populate: {
                              cta_graphic: {
                                    populate: {}
                              }
                        }
                  },
            }
      },
    };

    return await super.find(ctx);
  },
}));
