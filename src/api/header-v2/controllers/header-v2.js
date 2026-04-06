'use strict';

/**
 * header-v2 controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::header-v2.header-v2', () => ({
    async find(ctx) {
        ctx.query.populate = {
            logo_light: {
                populate: {}
            },
            logo_dark: {
                populate: {}
            },
            nav_items: {
                populate: {
                    feature_item: {
                        populate: {
                            featured_card: {
                                populate: {
                                    featured_image: {
                                        populate: {}
                                    }
                                }
                            }
                        }
                    },
                    sub_menu: {
                        populate: {
                            menu_items: {
                                populate: {
                                    links : {
                                        populate: {
                                            light_icon: {
                                                populate: {}
                                            },
                                            dark_icon: {
                                                populate: {}
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    social_links: {
                        populate: {
                            icon: {
                                populate: {}
                            }
                        }
                    },
                    cta_left: {
                        populate: {
                            start_icon: {
                                populate: {}
                            },
                            end_icon: {
                                populate: {}
                            }
                        }    
                    },
                    cta_right: {
                        populate: {
                            start_icon: {
                                populate: {}
                            },
                            end_icon: {
                                populate: {}
                            }
                        }
                    },
                }
            },
            cta_button: {
                populate: {
                    start_icon: {
                        populate: {}
                    },
                    end_icon: {
                        populate: {}
                    }
                }
            }
        }
        return await super.find(ctx);
    }
}));
