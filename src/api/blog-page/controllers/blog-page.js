'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::blog-page.blog-page', () => ({
  async find(ctx) {
    ctx.query.populate = {
          components: {
            on: {
                  "blogs.select-latest-single-blog": {
                        populate: {
                              select_latest_blog: {
                                    populate: {
                                          featured_image: {
                                                populate: {}
                                          },
                                          seo: {
                                                populate: {}
                                          },
                                          editor: {
                                                populate: {}
                                          },
                                          blog_category: {
                                                populate: {}
                                          }
                                    }
                              }
                        }
                  },
                  "blogs.select-all-blog": {
                        populate: {
                              select_all_blogs: {
                                    populate: {
                                          featured_image: {
                                                populate: {}
                                          },
                                          blog_category: {
                                                populate: {}
                                          }
                                    },
                                    fields: [
                                          'slug',
                                          'title',
                                          'excerpt',
                                          'createdAt',
                                          'updatedAt',
                                          'publishedAt',
                                          'index'
                                    ]
                              }
                        }
                  },
                  "layout.margin": {
                        populate: {}
                  },
                  "global.global-cta-graphic": { 
                        populate: {
                              cta_graphic: {
                                    populate: {}
                              }
                        }
                  },
            }
          }
    };

    return await super.find(ctx);
  }
}));
