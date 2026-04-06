'use strict';

// @ts-ignore
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::solutions-single.solutions-single', () => ({
      async find(ctx) {
            ctx.query.populate = {
                  components: {
                        on: {
                              'global.hero-block-medium': {
                                    populate: {
                                          cover_desktop: {
                                                populate: {}
                                          },
                                          cover_mobile: {
                                                populate: {}
                                          },
                                          g2_rating: {
                                                populate: {}
                                          }
                                    }
                              },
                              'layout.margin': {
                                    populate: {}
                              },
                              'solution.solutions-feature-with-category': {
                                    populate: {
                                          solution_by_industry_features: {
                                                populate: {
                                                      bullet_list: {
                                                            populate: {}
                                                      },
                                                      solutions_industry_category: {
                                                            populate: {}
                                                      },
                                                      image: {
                                                            populate: {}
                                                      }
                                                }
                                          },
                                          button: {
                                                populate: {}
                                          }
                                    }
                              },
                              'global.global-cta-graphic': {
                                    populate: {
                                          cta_graphic: {
                                                populate: "*"
                                          }
                                    }
                              },
                              'partners.value-proposition-block': {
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
                  },
            };

            return await super.find(ctx);
      }
}));
