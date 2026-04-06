'use strict';

// @ts-ignore
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::partners-single.partners-single', () => ({
      async find(ctx) {
            ctx.query.populate = {
                  components: {
                        on: {
                              "partners.hero-block-partners": {
                                    populate: {
                                          desktop_image: {
                                                populate: {}
                                          },
                                          mobile_img: {
                                                populate: {}
                                          }
                                    }
                              },
                              "layout.margin": {
                                    populate: {}
                              },
                              "partners.tab-block": {
                                    populate: {
                                          tab_data: {
                                                populate: {
                                                      main_logo: {
                                                            populate: {}
                                                      },
                                                      multi_logo: {
                                                            populate: {}
                                                      },
                                                      logos: {
                                                            populate: {
                                                                  logo: {
                                                                        populate: {}
                                                                  }
                                                            }
                                                      }
                                                }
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
                              "partners.feature-block-data": {
                                    populate: {
                                          block_data: {
                                                populate: {
                                                      logos_with_links: {
                                                            populate: {
                                                                  logo: {
                                                                        populate: {}
                                                                  }
                                                            }
                                                      },
                                                      image: {
                                                            populate: {}
                                                      },
                                                      logos: {
                                                            populate: {}
                                                      }
                                                }
                                          }
                                    }
                              },
                              "partners.join-partner-program": {
                                    populate: {}
                              },
                              "global.global-cta-graphic": {
                                    populate: {
                                          cta_graphic: {
                                                populate: "*"
                                          }
                                    }
                              },
                        }
                  }
            };

            return await super.find(ctx);
      }
}));
