'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::pricing.pricing', () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {
            on: {
                  "global.hero-block-medium-bullet-point": {
                        populate: {
                              cover_desktop: {
                                    populate: {}
                              },
                              cover_mobile: {
                                    populate: {}
                              },
                              bullet_point: {
                                    populate: {}
                              }
                        }
                  },
                  'layout.margin': { populate: {} },
                  'pricing.pricing-package': { populate: {
                        pricing_data: {
                              populate: {
                                    pricing_points: {
                                          populate: {
                                                icon: {
                                                      populate: {}
                                                }
                                          }
                                    },
                                    CTA_button: {
                                          populate: {}
                                    }
                              }
                        }
                  } },
                  'pricing.supercharge-your-experience': { populate: {
                        tab: {
                              populate: {
                                    points: {
                                          populate: {}
                                    },
                                    desktop_image: {
                                          populate: {}
                                    },
                                    mobile_image: {
                                          populate: {}
                                    }
                              }
                        }
                  } },
                  'global.cta-graphic-with-image': { populate: {
                        desktop_image: {
                              populate: {}
                        },
                        mobile_image: {
                              populate: {}
                        }
                  } }
            }
      }
    };

    return await super.find(ctx);
  }
}));
