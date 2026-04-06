'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::feature.feature', () => ({
      async find(ctx) {
            ctx.query.populate = {
                  components: {
                        on: {
                              "feature.info-hero-block": {
                                    populate: {
                                          boxdata: {
                                                populate: {
                                                      icon: {
                                                            populate: {}
                                                      }
                                                }
                                          },
                                          button: {
                                                populate: {}
                                          }
                                    }
                              },
                              "global.headline-text": {
                                    populate: {}
                              },
                              'storylane-demo.storylane-embedded-video-component': {
                                    populate: {
                                          storylane_embedded_videos: {
                                                populate: {},
                                          },
                                    }
                              },
                              "layout.margin": {
                                    populate: {}
                              },
                              "global.product-feature-block": {
                                    populate: {
                                          block_data: {
                                                populate: {
                                                      bullet_point: {
                                                            populate: {}
                                                      },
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
                              "feature.small-faq-block": {
                                    populate: {
                                          faqs: {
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
                              },
                              "global.global-cta-graphic": {
                                    populate: {
                                          cta_graphic: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  feature_icon_navy: {
                        populate: {}
                  },
                  feature_icon_white: {
                        populate: {}
                  },
                  feature_snippet: {
                        populate: {}
                  }
            };

            return await super.find(ctx);
      }
}));
