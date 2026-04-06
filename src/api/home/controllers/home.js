"use strict";

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::home.home", () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {
        on: {
          "faq.faq-block-structured": {
            populate: {
              faqs: {
                populate: {},
              },
            },
          },
          "global.in-line-cta": {
            populate: {
              media: {
                populate: {},
              },
            },
          },
          "global.customer-video-carousel": {
            populate: {
              customers: {
                populate: {
                  customer_photo: {
                    populate: {},
                  },
                  company_logo: {
                    populate: {},
                  },
                  solutions: {
                    populate: {},
                  },
                  media: {
                    populate: {},
                  },
                  customer_headshot_large: {
                    populate: {},
                  },
                  Video_Testimonial_block: {
                    populate: {
                      media: {
                        populate: {},
                      },
                    },
                  },
                },
              },
            },
          },
          "global.2-column-content": {
            populate: {
              column_media: {
                populate: {},
              },
              column_media2: {
                populate: {},
              },
            },
          },
          "cta.in-line-large-cta": {
            populate: {},
          },
          "global.feature-tabs-ui-images": {
            populate: {
              feature_group: {
                populate: {
                  product_features: {
                    populate: {
                      feature_icon_white: {
                        populate: {},
                      },
                      feature_icon_navy: {
                        populate: {}
                      },
                      feature_snippet: {
                        populate: {}
                      }
                    },
                  },
                  selected_feature_media: {
                    populate: {}
                  }
                }
              }
            },
          },
          "global.customer-logo-carousel": {
            populate: {
              g2_rating: {
                populate: {
                  g2_logo: {
                    populate: {},
                  },
                },
              },
              customer_companies: {
                populate: {
                  logo: {
                    populate: {},
                  },
                  customer_individual: {
                    populate: {
                      headshot: {
                        populate: {},
                      },
                      company: {},
                    },
                  },
                },
              },
            },
          },
          "global.homepage-hero-centered": {
            populate: {
              Media_Carousel: {
                populate: {},
              },
              mobile_media: {
                populate: {},
              },
            },
          },
          "global.hero-block-large": {
            populate: {
              cover_desktop: {
                populate: {},
              },
              cover_mobile: {
                populate: {},
              },
              carousel_slides: {
                populate: {},
              },
            },
          },
          "global.logos-carousel": {
            populate: {
              logos: {
                populate: {},
              },
            },
          },
          "global.product-summary-block": {
            populate: {
              tab1_image: {
                populate: {},
              },
              tab2_image: {
                populate: {},
              },
              tab3_image: {
                populate: {},
              },
              tab4_image: {
                populate: {},
              },
              bottom_left_image: {
                populate: {},
              },
              bottom_right_image: {
                populate: {},
              },
            },
          },
          "global.large-testimonial-image-left-block": {
            populate: {
              image: {
                populate: {},
              },
            },
          },
          "global.numbers": { populate: {} },
          "global.product-feature": {
            populate: {
              accordions: {
                populate: {
                  image: {
                    populate: {},
                  },
                },
              },
            },
          },
          "global.large-testimonial-image-right": {
            populate: {
              points: {
                populate: {},
              },
              avatar: {
                populate: {},
              },
              image_right: {
                populate: {},
              },
            },
          },
          "global.three-cta-blocks": { populate: {} },
          "layout.margin": { populate: {} },
          "global.embedded-video": { populate: {} },
          "global.customer-story-slider": { populate: {} },
          "global.cta-graphic": { populate: {} },
          "global.hero-block-medium": { populate: {} },
          "global.integrations": { populate: {} },
          "global.product-core-features": { populate: {} },
          "global.value-proposition-white": { populate: {} },
          "seo.seo": { populate: {} },
          "seo.editor": { populate: {} },
          "blogs.select-all-blog": { populate: {} },
          "blogs.select-latest-single-blog": { populate: {} },
          "book-demo.hero-block": { populate: {} },
          "careers.hero-block": { populate: {} },
          "careers.ready-to-join-our-crew": { populate: {} },
          "careers.social-media": { populate: {} },
          "company.contact-us-form": { populate: {} },
          "company.hero-block": { populate: {} },
          "company.leadership-slide": { populate: {} },
          "company.leadership-slider": { populate: {} },
          "company.referral-form": { populate: {} },
          "company.text-block": { populate: {} },
          "company.two-column-text-block": { populate: {} },
          "contractor-calculato.hero-block": { populate: {} },
          "contractor-calculato.section-calculations": { populate: {} },
          "contractor-calculato.section-invoices-and-payment": { populate: {} },
          "customer-storie.customer-storie-block": { populate: {} },
          "customer-storie.customer-stories-data": { populate: {} },
          "faq.content-cta-block": { populate: {} },
          "faq.faqs": { populate: {} },
          "faq.hero-block-without-image": { populate: {} },
          "faq.small-faq-block": { populate: {} },
          "feature.info-hero-block": { populate: {} },
          "feature.small-faq-block": { populate: {} },
          "generic.customer-story-slide": { populate: {} },
          "generic.image-block": { populate: {} },
          "generic.image-text-description-url": { populate: {} },
          "generic.image-text-url": { populate: {} },
          "generic.product-core-feature": { populate: {} },
          "generic.product-feature-accordion": { populate: {} },
          "generic.text-and-image-content-block": { populate: {} },
          "generic.text-description": { populate: {} },
          "generic.text-url-description": { populate: {} },
          "generic.text": { populate: {} },
          "global.button": { populate: {} },
          "global.cta-graphic-with-image": { populate: {} },
          "global.global-cta-graphic": {
            populate: {
              cta_graphic: {
                populate: {},
              },
            },
          },
          "global.global-customer-story-slider": { populate: {} },
          "global.hero-block-image": { populate: {} },
          "global.hero-block-medium-bullet-point": { populate: {} },
          "global.icon-box": { populate: {} },
          "global.product-feature-block-content": { populate: {} },
          "global.product-feature-block": { populate: {} },
          "global.single-title": { populate: {} },
          "global.title-description-image": { populate: {} },
          "mobile-app.mobile-app-hero-block": { populate: {} },
          "mobile-app.mobile-product-feature-data": { populate: {} },
          "mobile-app.mobile-product-feature": { populate: {} },
          "partners.feature-block-data": { populate: {} },
          "partners.hero-block-partners": { populate: {} },
          "partners.join-partner-program": { populate: {} },
          "partners.product-feature-block-with-logo-data": { populate: {} },
          "partners.tab-block": { populate: {} },
          "partners.tab-data": { populate: {} },
          "partners.value-proposition-block": { populate: {} },
          "podcasts.hosted-by": { populate: {} },
          "podcasts.select-all-podcast": { populate: {} },
          "podcasts.select-latest-single-podcast": { populate: {} },
          "pricing.supercharge-your-experience": { populate: {} },
          "pricing.tab": { populate: {} },
          "resources.hero-resources": { populate: {} },
          "resources.select-latest-article": { populate: {} },
          "resources.select-latest-podcast": { populate: {} },
          "resources.select-latest-youtube": {
            populate: {
              select_lastest_youtubes: {
                populate: {
                  image: {
                    populate: {},
                  },
                },
              },
            },
          },
          "resources.select-webinars": { populate: {} },
          "shared.seo": { populate: {} },
          "solution.select-testimonial-by-industry-data": { populate: {} },
          "solution.select-testimonial-by-industry": { populate: {} },
          "solution.solutions-feature-with-category": { populate: {} },
          "testimonials.large-testimonial-block": { populate: {} },
          "sliders.testimonial-slider": { populate: {} },
          "global.social-proof-component": { populate: {} },
          "feature.challenge-progress-block": { populate: {} },
          "accordion.product-features-tabs-accordion-repeatable": {
            populate: {},
          },
          "storylane-demo.storylane-embedded-video-component": {
            populate: {
              storylane_embedded_videos: {
                populate: {},
              },
            },
          },
          "global.challenge-progress": { populate: {} },
          "global.headline-text": { populate: {} },
          "global.title-image": { populate: {} },
          "generic.badges": { populate: {} },
          "generic.richtext": { populate: {} },
          "global.responsive-hero-block": {
            populate: {
              image_block: {
                populate: {},
              },
              static_image: {
                populate: {},
              },
            },
          },
          "global.trusted-by-logos-with-hover-quote-card": {
            populate: {
              customers: {
                populate: {
                  customer_photo: {
                    populate: {},
                  },
                  company_logo: {
                    populate: {},
                  },
                  solutions: {
                    populate: {},
                  },
                  performance_metrics_block: {
                    populate: {},
                  },
                  media: {
                    populate: {},
                  },
                  customer_headshot_large: {
                    populate: {},
                  },
                  Video_Testimonial_block: {
                    populate: {},
                  },
                },
              },
            },
          },
          "global.customers-show-case": {
            populate: {
              customers: {
                populate: {
                  customer_photo: {
                    populate: {},
                  },
                  company_logo: {
                    populate: {},
                  },
                  solutions: {
                    populate: {},
                  },
                  performance_metrics_block: {
                    populate: {},
                  },
                  media: {
                    populate: {},
                  },
                  customer_headshot_large: {
                    populate: {},
                  },
                  Video_Testimonial_block: {
                    populate: {},
                  },
                },
              },
            },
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
            },
          },
          "global.embed-4-videos-v2": {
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
            },
          },
          "global.resources-bento-component": {
            populate: {
              Horizontal: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
              Vertical: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
              rectangles: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
              squares: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
            },
          },
          "global.resources-bento-component-v2": {
            populate: {
              Horizontal: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
              Vertical: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
              rectangles: {
                populate: {
                  Thumbnail: {
                    populate: {},
                  },
                },
              },
            },
          },
          "feature.simple-feature-tabs": {
            populate: {
              feature_types: {
                populate: {
                  features_with_pages: {
                    populate: {},
                  },
                  features_without_pages: {
                    populate: {},
                  },
                },
              },
            },
          },
          "global.values-block": {
            populate: {
              Values_Block: {
                populate: {
                  mixed_media: {
                    populate: {},
                  },
                  button: {
                    populate: {},
                  },
                },
              },
            },
          },
          "global.values-block-v2": {
            populate: {
              Values_Block: {
                populate: {
                  mixed_media: {
                    populate: {},
                  },
                  button: {
                    populate: {},
                  },
                },
              },
            },
          },
          "global.gated-tool": { populate: {} },
          "pricing.pricing-package": { populate: {} },
          "blogs.related-blogs": { populate: {
            blogs: {
              populate: {
                featured_image: {
                  populate: {},
                },
                blog_category: {
                  populate: {},
                },
              },
            },
          } },
        },
      },
    };

    return await super.find(ctx);
  },
}));
