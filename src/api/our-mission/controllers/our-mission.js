'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::our-mission.our-mission', () => ({
  async find(ctx) {
    ctx.query.populate = {
          components: {
            on: {
                  "global.hero-block-image": {
                        populate: {
                              button: {
                                    populate: {}
                              },
                              image: {
                                    populate: {}
                              }
                        }
                  },
                  "layout.margin": {
                        populate: {}
                  },
                  "global.embedded-video": {
                        populate: {
                              video: {
                                    populate: {}
                              },
                              storylane_embedded_videos: {
                                    populate: {}
                              }
                        }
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
                                          },
                                          bullet_point: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  "global.cta-graphic-with-image": {
                        populate: {
                              desktop_image: {
                                    populate: {}
                              },
                              mobile_image: {
                                    populate: {}
                              }
                        }
                  },
                  "global.value-proposition-white": {
                        populate: {
                              icon_1: {
                                    populate: {}
                              },
                              icon_2: {
                                    populate: {}
                              },
                              icon_3: {
                                    populate: {}
                              }
                        }
                  },
                  "global.logos-carousel": {
                        populate: {
                              logos: {
                                    populate: {}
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
