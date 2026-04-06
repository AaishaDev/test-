'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::careers.careers', () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {
            on: {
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
                  "global.title-description-image": {
                        populate: {
                              image: {
                                    populate: {}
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
                  "global.headline-text": {
                        populate: {}
                  },
                  "generic.image-block": {
                        populate: {
                              image: {
                                    populate: {}
                              }
                        }
                  },
                  "global.embeds-4-videos": { 
                        populate: {
                              CTA_button: {
                                    populate: {},
                              },
                              Default_video: {
                                    populate: {},
                              },
                              supporting_videos_pick_3s: {
                                    populate: {},
                              },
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
                  "partners.value-proposition-block": {
                        populate: {
                              block_data: {
                                    populate: {
                                          icon: {
                                                populate: {}
                                          }
                                    }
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
