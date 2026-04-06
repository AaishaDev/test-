'use strict';

// @ts-ignore
const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::solution.solution', () => ({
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
                              "accordion.product-features-tabs-accordion-repeatable": {
                                    populate: {
                                          accordion_tabs: {
                                                populate: {
                                                      accordion_tabs_static: {
                                                            populate: {
                                                                  feature_on_tab_icon: {
                                                                        populate: {}
                                                                  },
                                                                  selected_feature_on_tab_icon: {
                                                                        populate: {}
                                                                  },
                                                                  selected_tab_features: {
                                                                        populate: {
                                                                              callout_data: {
                                                                                    populate: {
                                                                                          icon: {
                                                                                                populate: {}
                                                                                          }
                                                                                    }
                                                                              },
                                                                              selected_feature_image: {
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
                              "sliders.testimonial-slider": {
                                    populate: {
                                          slides: {
                                                populate: {
                                                      customer_logo: {
                                                            populate: {}
                                                      },
                                                      user_evidence_logo: {
                                                            populate: {}
                                                      }
                                                }
                                          }
                                    }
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
                              "feature.small-faq-block": {
                                    populate: {
                                          faqs: {
                                                populate: {}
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
                              "solution.select-testimonial-by-industry": {
                                    populate: {
                                          solutions_testimonial_by_segment: {
                                                populate: {
                                                      button_1: { populate: {} },
                                                      button_2: { populate: {} },
                                                      image: { populate: {} },
                                                      logo: { populate: {} }
                                                }
                                          }
                                    }
                              },
                              "solution.select-testimonial-by-industry-data": {
                                    populate: {
                                          solutions_testimonial_by_industrys: {
                                                populate: {
                                                      button: { populate: {} },
                                                      image: { populate: {} },
                                                      logo: { populate: {} }
                                                }
                                          }
                                    }
                              },
                              "solution.solutions-feature-with-category": {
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
                              "testimonials.large-testimonial-block": {
                                    populate: {
                                          customer_image: { populate: {} }
                                    }
                              },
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
                              }
                        }
                  }
            };

            return await super.find(ctx);
      }
}));