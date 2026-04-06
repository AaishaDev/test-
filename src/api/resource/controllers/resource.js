'use strict';

// @ts-ignore
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::resource.resource', () => ({
      async find(ctx) {
            ctx.query.populate = {
                  components: {
                        on: {
                              "resources.hero-resources": {
                                    populate: {
                                          select_blog: {
                                                populate: {
                                                      featured_image: {
                                                            populate: {}
                                                      }
                                                }
                                          },
                                          select_podcast: {
                                                populate: {
                                                      image: {
                                                            populate: {}
                                                      }
                                                }
                                          },
                                          select_youtube: {
                                                populate: {
                                                      image: {
                                                            populate: {}
                                                      }
                                                }
                                          }
                                    }
                              },
                              "layout.margin": {
                                    populate: {}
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
                              "resources.select-webinars": {
                                    populate: {
                                          select_webinars: {
                                                populate: {
                                                      image: {
                                                            populate: {}
                                                      }
                                                }
                                          }
                                    }
                              },
                              "resources.select-latest-youtube": {
                                    populate: {
                                          select_lastest_youtubes: {
                                                populate: {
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
                                                populate: "*"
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
                        }
                  }
            };

            return await super.find(ctx);
      }
}));
