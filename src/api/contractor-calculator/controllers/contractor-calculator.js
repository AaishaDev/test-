'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::contractor-calculator.contractor-calculator', () => ({
  async find(ctx) {
    ctx.query.populate =     {
          components: {
            on: {
                  "contractor-calculato.hero-block": {
                        populate: {
                              image: {
                                    populate: {}
                              }
                        }
                  },
                  "layout.margin": {
                        populate: {}
                  },
                  "contractor-calculato.section-calculations": {
                        populate: {
                              image: {
                                    populate: {}
                              },
                              bullet_list: {
                                    populate: {}
                              }
                        }
                  },
                  "contractor-calculato.section-invoices-and-payment": {
                        populate: {
                              image: {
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
