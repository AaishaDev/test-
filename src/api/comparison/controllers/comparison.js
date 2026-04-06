'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::comparison.comparison', () => ({
  async find(ctx) {
    ctx.query.populate = {
      Components: {
        on: {
          "feature.info-hero-block": {
            populate: {
              button: {
                populate: {}
              }
            }
          },
          "comparison.comparison-card": {
            populate: {}
          },
          "generic.image-block": {
            populate: {
              image: {
                populate: {}
              }
            }
          },
          "comparison.comparison-table-repeatable": {
            populate: {
              Table: {
                populate: {
                  table_data: {
                    populate: {}
                  },
                }
              }
            }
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
          "global.hero-block-image": {
            populate: {
              image: {
                populate: {}
              },
              button: {
                populate: {}
              }
            }
          },
          "global.hero-block-large": {
            populate: {
              cover_desktop: {
                populate: {}
              },
              cover_mobile: {
                populate: {}
              }
            }
          },
          "global.product-feature-block": {
            populate: {
              block_data: {
                populate: {
                  image: {
                    populate: {}
                  },
                  button: {
                    populate: {}
                  },
                  bullet_point: {
                    populate: {}
                  }
                }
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
          "global.cta-graphic": {
            populate: {}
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
          "global.global-cta-graphic": {
            populate: {
              cta_graphic: {
                populate: {}
              }
            }
          },
          "layout.margin": {
            populate: {}
          },
          "global.headline-text": {
            populate: {}
          },
          "storylane-demo.storylane-embedded-video-component": {
            populate: {
              storylane_embedded_videos: {
                populate: {}
              }
            }
          },
          "global.global-customer-story-slider": {
            populate: {
                  customer_story_slider: {
                        populate: {
                              globalslides: {
                                    populate: {
                                          slides: {
                                                populate: {
                                                      logo: {
                                                            populate: {}
                                                      },
                                                      cover: {
                                                            populate: {}
                                                      }
                                                }
                                          }
                                    }
                              }
                        }
                  }
            }
          }
        }
      }
    };

    return await super.find(ctx);
  }
}));
