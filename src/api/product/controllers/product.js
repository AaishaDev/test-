'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::product.product', () => ({
  async find(ctx) {
    ctx.query.populate = {
          components: {
            on: {
                  "global.hero-block-medium": {
                        populate: {
                              cover_desktop: {
                                    populate: {}
                              },
                              cover_mobile: {
                                    populate: {}
                              },
                              g2_rating: {
                                    populate: {
                                          g2_logo: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  "layout.margin": { populate: {} },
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
                  'storylane-demo.storylane-embedded-video-component': { populate: {
                        storylane_embedded_videos: {
                        populate: {},
                        },
                  } },
                  "global.product-core-features": {
                        populate: {
                              product_features_1: {
                                    populate: {
                                          image_desktop: {
                                                populate: {}
                                          },
                                          image_mobile: {
                                                populate: {}
                                          }
                                    }
                              },
                              product_features_2: {
                                    populate: {
                                          image_desktop: {
                                                populate: {}
                                          },
                                          image_mobile: {
                                                populate: {}
                                          }
                                    }
                              },
                              product_features_3: {
                                    populate: {
                                          image_desktop: {
                                                populate: {}
                                          },
                                          image_mobile: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  "global.integrations": {
                        populate: {
                              cover: {
                                    populate: {}
                              }
                        }
                  },
                  "global.cta-graphic": {
                        populate: {}
                  }
            }
          }
    };

    return await super.find(ctx);
  }
}));
