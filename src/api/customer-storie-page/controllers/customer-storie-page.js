'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::customer-storie-page.customer-storie-page', () => ({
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
                  "customer-storie.customer-storie-block": {
                        populate: {
                              block_data: {
                                    populate: {
                                          person_img: {
                                                populate: {}
                                          },
                                          logo: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  "global.numbers": {
                        populate: {}
                  },
                  "global.logos-carousel": {
                        populate: {
                              logos: {
                                    populate: {}
                              }
                        }
                  },
                  "blogs.select-all-blog": {
                        populate: {
                              select_all_blogs: {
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
