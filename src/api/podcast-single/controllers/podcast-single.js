'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::podcast-single.podcast-single', () => ({
  async find(ctx) {
    ctx.query.populate = {
      components: {
        on: {
          "podcasts.select-latest-single-podcast": {
            populate: {
              select_latest_podcast: {
                populate: {
                  image: {
                    populate: {}
                  }
                }
              }
            }
          },
          "podcasts.hosted-by": {
            populate: {}
          },
          "layout.margin": {
            populate: {}
          },
          "podcasts.select-all-podcast": {
            populate: {
              select_all_podcasts: {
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
                            populate: {}
                      }
                }
          },
          "seo.seo": {
            populate: {}
          }
        }
      }
    };

    return await super.find(ctx);
  }
}));
