'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::blog.blog', () => ({
  async find(ctx) {
    // Check if this is a single blog query (has slug filter) or a listing query
    const isSingleBlogQuery = ctx.query.filters?.slug?.$eq || ctx.query.filters?.slug;
    
    if (isSingleBlogQuery) {
      // For single blog pages, populate everything including content
      ctx.query.populate = {
        blog_category: {
          populate: {}
        },
        featured_image: {
          populate: {}
        },
        seo: {
          populate: {}
        },
        editor: {
          populate: {}
        }
      };
      // Don't restrict fields - fetch everything including content
    } else {
      // For listing pages, only populate necessary fields and exclude content
      ctx.query.populate = {
        blog_category: {
          populate: {}
        },
        featured_image: {
          populate: {}
        }
      };
      
      // Exclude the heavy 'content' field from listing responses
      ctx.query.fields = [
        'slug',
        'title',
        'excerpt',
        'createdAt',
        'updatedAt',
        'publishedAt',
        'meta_title',
        'h1',
        'meta_description',
        'canonical',
        'index'
      ];
    }

    return await super.find(ctx);
  }
}));
