'use strict';

// @ts-ignore
const { createCoreController } = require('@strapi/strapi').factories;

const getPopulateQuery = () => ({
      components: {
            on: {
                  'global.hero-block-medium-bullet-point': {
                        populate: ['bullet_point', 'cover_desktop', 'cover_mobile']
                  },
                  'global.hero-block-image': {
                        populate: ['image', 'button']
                  },
                  'global.hero-block-medium': {
                        populate: {
                              cover_desktop: true,
                              cover_mobile: true,
                              g2_rating: {
                                    populate: ['g2_logo']
                              }
                        }
                  },
                  'global.logos-carousel': {
                        populate: ['logos']
                  },
                  'global.product-feature-block': {
                        populate: {
                              block_data: {
                                    populate: {
                                          bullet_point: true,
                                          button: true,
                                          image: true,
                                          storylane_embedded_videos: {
                                                populate: '*'
                                          }
                                    }
                              }
                        }
                  },
                  'testimonials.large-testimonial-block': {
                        populate: ['customer_image', 'grid_background']
                  },
                  'global.social-proof-component': {
                        populate: {
                              bages: {
                                    populate: ['bages', 'rating_logo']
                              }
                        }
                  },
                  'comparison.comparison-table-new': {
                        populate: {
                              comparison_pages_new: {
                                    populate: {
                                          featured_categories: true,
                                          featured_competitors: {
                                                populate: {
                                                      logo: true,
                                                      g2_rating: {
                                                            populate: {
                                                                  g_2_categories_new: true
                                                            }
                                                      }
                                                }
                                          }
                                    }
                              }
                        }
                  },
                  'global.large-testimonial-image-right': {
                        populate: ['points', 'avatar', 'image_right']
                  },
                  'feature.challenge-progress-block': {
                        populate: ['progress_bars']
                  },
                  'sliders.testimonial-slider': {
                        populate: {
                              slides: {
                                    populate: ['customer_logo', 'user_evidence_logo']
                              }
                        }
                  },
                  'global.global-cta-graphic': {
                        populate: {
                              cta_graphic: {
                                    populate: '*'
                              }
                        }
                  },
                  'feature.info-hero-block': {
                        populate: {
                              boxdata: {
                                    populate: ['icon']
                              },
                              button: true
                        }
                  },
                  'global.hero-block-large': {
                        populate: ['cover_desktop', 'cover_mobile', 'carousel_slides']
                  },
                  'global.three-cta-blocks': {
                        populate: ['cta_image_1', 'cta_image_2', 'cta_image_3']
                  },
                  'global.value-proposition-white': {
                        populate: ['icon_1', 'icon_2', 'icon_3']
                  },
                  'global.product-core-features': {
                        populate: {
                              product_features_1: { populate: ['image_desktop', 'image_mobile'] },
                              product_features_2: { populate: ['image_desktop', 'image_mobile'] },
                              product_features_3: { populate: ['image_desktop', 'image_mobile'] }
                        }
                  },
                  'global.product-summary-block': {
                        populate: ['tab1_image', 'tab2_image', 'tab3_image', 'bottom_left_image', 'bottom_right_image', 'tab4_image']
                  },
                  'global.integrations': {
                        populate: ['cover']
                  },
                  'global.icon-box': {
                        populate: ['icon']
                  },
                  'global.embedded-video': {
                        populate: {
                              video: true,
                              storylane_embedded_videos: {
                                    populate: '*'
                              }
                        }
                  },
                  'global.cta-graphic-with-image': {
                        populate: ['desktop_image', 'mobile_image']
                  },
                  'global.customer-story-slider': {
                        populate: {
                              slides: {
                                    populate: ['logo', 'cover']
                              }
                        }
                  },
                  'global.global-customer-story-slider': {
                        populate: {
                              customer_story_slider: {
                                    populate: {
                                          globalslides: {
                                                populate: {
                                                      slides: {
                                                            populate: ['logo', 'cover']
                                                      }
                                                }
                                          }
                                    }
                              }
                        }
                  },
                  'global.title-description-image': {
                        populate: ['image']
                  },
                  'global.gated-tool': {
                        populate: {
                              Inputs: { populate: ['CTA_button'] },
                              Demo_Form_Page: { populate: ['CTA_button'] },
                              Results_CTA: { populate: ['CTA_button'] }
                        }
                  },
                  'global.home-centered-hero-bullets': {
                        populate: ['media']
                  },
                  'accordion.product-features-tabs-accordion-repeatable': {
                        populate: {
                              accordion_tabs: {
                                    populate: {
                                          accordion_tabs_static: {
                                                populate: {
                                                      feature_on_tab_icon: true,
                                                      selected_feature_on_tab_icon: true,
                                                      selected_tab_features: {
                                                            populate: ['selected_feature_image']
                                                      }
                                                }
                                          }
                                    }
                              }
                        }
                  },
                  'feature.simple-feature-tabs': {
                        populate: {
                              feature_types: {
                                    populate: {
                                          features_with_pages: {
                                                populate: ['feature_icon_navy', 'feature_icon_white', 'feature_snippet']
                                          },
                                          features_without_pages: {
                                                populate: ['feature_icon_navy', 'feature_icon_white', 'feature_screenshot']
                                          }
                                    }
                              }
                        }
                  },
                  'pricing.supercharge-your-experience': {
                        populate: {
                              tab: {
                                    populate: ['points', 'desktop_image', 'mobile_image']
                              }
                        }
                  },
                  'layout.margin': {
                        populate: '*'
                  },
                  'global.numbers': {
                        populate: '*'
                  },
            }
      }
});

module.exports = createCoreController('api::partnersall.partnersall', () => ({
      async find(ctx) {
            ctx.query = {
                  ...ctx.query,
                  populate: getPopulateQuery()
            };

            return await super.find(ctx);
      },

      async findOne(ctx) {
            ctx.query = {
                  ...ctx.query,
                  populate: getPopulateQuery()
            };

            return await super.findOne(ctx);
      },
}));
