'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::book-demo.book-demo', () => ({
  async find(ctx) {
    ctx.query.populate = {
          components: {
            on: {
                  "book-demo.book-demo-form": {
                        populate: {
                              logos: {
                                    populate: {}
                              },
                              logo: {
                                    populate: {}
                              },
                              cover: {
                                    populate: {}
                              }
                        }
                  }
            }
          }
    };

    return await super.find(ctx);
  }
}));
