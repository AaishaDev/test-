module.exports = ({ env }) => ({
  "strapi-plugin-populate-deep": {},
  "duplicate-button": true,
    upload: {
    config: {
      provider: "strapi-provider-cloudflare-r2",
      providerOptions: {
        credentials: {
          accessKeyId: env("AWS_ACCESS_KEY_ID"),
          secretAccessKey: env("AWS_SECRET_ACCESS_KEY"),
        },
        region: env("AWS_REGION"), // e.g "fr-par"
        endpoint: env("AWS_ENDPOINT_URL_S3"), // e.g. "https://s3.fr-par.scw.cloud"
        params: {
          Bucket: env("BUCKET_NAME"),
        },
        cloudflarePublicAccessUrl: env("CF_PUBLIC_ACCESS_URL"),
      },
    },
  },
  publisher: {
    enabled: true,
    config: {
      hooks: {
        beforePublish: async ({ strapi, uid, entity }) => {
          
        },
        afterPublish: async ({ strapi, uid, entity }) => {
          
        },
        beforeUnpublish: async ({ strapi, uid, entity }) => {
          
        },
        afterUnpublish: async ({ strapi, uid, entity }) => {
          
        },
      },
      contentTypes: [
          'api::blog.blog',
      ],
    },
  },
  seo: {
    enabled: true,
  },
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: "sandbox.smtp.mailtrap.io",
        port: 465,
        secure: false,
        auth: {
          user: "34954f2d4491cd",
          pass: "aaa523a7efb190",
        },
        tls: {
          rejectUnauthorized: false,
        },
        debug: true,
        logger: true,
      },
      settings: {
        defaultFrom: "no-reply@example.com",
        defaultReplyTo: "no-reply@example.com",
      },
    },
  },
  'preview-button': {
    config: {
      contentTypes: [
        {
          uid: 'api::blacklist.blacklist',
          draft: {
            // url: 'http://localhost:1337/api/blacklists/{id}?publicationState=preview&populate=deep',
            url: 'https://www.fieldpulse.com/blacklist/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/blacklists/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/blacklist/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::blog.blog',
          draft: {
            // url: 'http://localhost:1337/api/blogs?publicationState=preview&filters[slug][$eq]={slug}&populate=deep',
            url: 'https://www.fieldpulse.com/resources/blog/{slug}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/blogs?filters[slug][$eq]={slug}&populate=deep ',
            url: 'https://www.fieldpulse.com/resources/blog/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::blog-category.blog-category',
          draft: {
            // url: 'http://localhost:1337/api/blog-categories/{id}?publicationState=preview&populate=deep',
            url: 'https://www.fieldpulse.com/blog-category/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/blog-categories/{id}?populate=deep  ',
            url: 'https://www.fieldpulse.com/blog-category/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::g2-categories-new.g2-categories-new',
          draft: {
            // url: 'http://localhost:1337/api/g2-categories-news/{id}?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/g2-categories-new/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/g2-categories-news/{id}?populate=deep  ',
            url: 'https://www.fieldpulse.com/g2-categories-new/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::competitor-new.competitor-new',
          draft: {
            // url: 'http://localhost:1337/api/competitor-news/{id}?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/competitor-new/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/competitor-news/{id}?populate=deep  ',
            url: 'https://www.fieldpulse.com/competitor-new/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::blog-page.blog-page',
          draft: {
            // url: 'http://localhost:1337/api/blog-page?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/blog-page?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/blog-page?populate=deep ',
            url: 'https://www.fieldpulse.com/blog-page',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::book-demo.book-demo',
          draft: {
            // url: 'http://localhost:1337/api/book-demo?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/book-demo?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/book-demo?populate=deep ',
            url: 'https://www.fieldpulse.com/book-demo',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::book-demo-success-single.book-demo-success-single',
          draft: {
            // url: 'http://localhost:1337/api/book-demo-success-single?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/book-demo-success-single?preview=true',
            query: {},
            openTarget: '_blank',
          },
          published: {
            // url: 'http://localhost:1337/api/book-demo-success-single?populate=deep  ',
            url: 'https://www.fieldpulse.com/book-demo-success-single',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::careers.careers',
          draft: {
            // url: 'http://localhost:1337/api/careers?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/company/careers?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/careers?populate=deep  ',
            url: 'https://www.fieldpulse.com/company/careers',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::comparison.comparison',
          draft: {
            // url: 'http://localhost:1337/api/comparisons?publicationState=preview&filters[slug][$eq]={slug}&populate=deep',
            url: 'https://www.fieldpulse.com/comparison/{slug}?preview=true',
            query: {},
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/comparisons?filters[slug][$eq]={slug}&populate=deep',
            url: 'https://www.fieldpulse.com/comparison/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::comparison-pages-new.comparison-pages-new',
          draft: {
            // url: 'http://localhost:1337/api/comparison-pages-new?publicationState=preview&filters[slug][$eq]={slug}&populate=deep',
            url: 'https://www.fieldpulse.com/comparison-pages-new/{slug}?preview=true',
            query: {},
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/comparison-pages-new?filters[slug][$eq]={slug}&populate=deep',
            url: 'https://www.fieldpulse.com/comparison-pages-new/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::contact-us.contact-us',
          draft: {
            // url: 'http://localhost:1337/api/contact-us?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/company/contact-us?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/contact-us?populate=deep ',
            url: 'https://www.fieldpulse.com/company/contact-us',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::contractor-calculator.contractor-calculator',
          draft: {
            // url: 'http://localhost:1337/api/contractor-calculator?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/contractor-calculator?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/contractor-calculator?populate=deep ',
            url: 'https://www.fieldpulse.com/contractor-calculator',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::cookie.cookie',
          draft: {
            // url: 'http://localhost:1337/api/cookie?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/cookie?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/cookie?populate=deep  ',
            url: 'https://www.fieldpulse.com/cookie',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::cta-graphic.cta-graphic',
          draft: {
            // url: 'http://localhost:1337/api/cta-graphics/{id}?publicationState=preview&&populate=deep  ',
            url: 'https://www.fieldpulse.com/cta-graphic/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/cta-graphics/{id}?populate=deep  ',
            url: 'https://www.fieldpulse.com/cta-graphic/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::custom-landing-page.custom-landing-page',
          draft: {
            // url: 'http://localhost:1337/api/custom-landing-pages?publicationState=preview&filters[slug][$eq]={slug}&populate=deep  ',
            url: 'https://www.fieldpulse.com/landing-page/{slug}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/custom-landing-pages?filters[slug][$eq]={slug}&populate=deep ',
            url: 'https://www.fieldpulse.com/landing-page/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::customer-story-slider.customer-story-slider',
          draft: {
            // url: 'http://localhost:1337/api/customer-story-sliders/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/customer-story-slider/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/customer-story-sliders/{id}?&populate=deep ',
            url: 'https://www.fieldpulse.com/customer-story-slider/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::faq-s.faq-s',
          draft: {
            // url: 'http://localhost:1337/api/faqs-s/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/faq-s/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/faqs-s/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/faq-s/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::industry-card.industry-card',
          draft: {
            // url: 'http://localhost:1337/api/industry-cards/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/industry-card/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/industry-cards/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/industry-card/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::integration-partner-card.integration-partner-card',
          draft: {
            // url: 'http://localhost:1337/api/integration-partner-cards/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/integration-partner-card/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/integration-partner-cards/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/integration-partner-card/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::nav-company.nav-company',
          draft: {
            // url: 'http://localhost:1337/api/nav-companies/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/nav-company/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/nav-companies/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/nav-company/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::nav-feature.nav-feature',
          draft: {
            // url: 'http://localhost:1337/api/nav-features/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/nav-feature/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/nav-features/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/nav-feature/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::nav-resource.nav-resource',
          draft: {
            // url: 'http://localhost:1337/api/nav-resources/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/nav-resource/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/nav-resources/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/nav-resource/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::nav-solution.nav-solution',
          draft: {
            // url: 'http://localhost:1337/api/nav-solutions/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/nav-solution/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/nav-solutions/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/nav-solution/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::solution.solution',
          draft: {
            // url: 'http://localhost:1337/api/solutions?publicationState=preview&filters[slug][$eq]={slug}&populate=deep  ',
            url: 'https://www.fieldpulse.com/solutions/{slug}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/solutions?filters[slug][$eq]={slug}&populate=deep ',
            url: 'https://www.fieldpulse.com/solutions/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::solution-by-industry-feature.solution-by-industry-feature',
          draft: {
            // url: 'http://localhost:1337/api/solution-by-industry-features/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/solution-by-industry-feature/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/solution-by-industry-features/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/solution-by-industry-feature/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::solutions-industry-category.solutions-industry-category',
          draft: {
            // url: 'http://localhost:1337/api/solutions-industry-categories/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/solutions-industry-category/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/solutions-industry-categories/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/solutions-industry-category/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::solutions-testimonial-by-industry-data.solutions-testimonial-by-industry-data',
          draft: {
            // url: 'http://localhost:1337/api/solutions-testimonial-by-industry-datas/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/solutions-testimonial-by-industry-data/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/solutions-testimonial-by-industry-datas/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/solutions-testimonial-by-industry-data/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::solutions-testimonial-by-industry.solutions-testimonial-by-industry',
          draft: {
            // url: 'http://localhost:1337/api/solutions-testimonial-by-industries/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/solutions-testimonial-by-industry/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/solutions-testimonial-by-industries/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/solutions-testimonial-by-industry/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::storylane-embedded-video.storylane-embedded-video',
          draft: {
            // url: 'http://localhost:1337/api/storylane-embedded-videos/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/storylane-embedded-video/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/storylane-embedded-videos/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/storylane-embedded-video/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::webinar.webinar',
          draft: {
            // url: 'http://localhost:1337/api/webinars/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/webinar/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/webinars/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/webinar/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::partnersall.partnersall',
          draft: {
            // url: 'http://localhost:1337/api/partners?publicationState=preview&filters[slug][$eq]={slug}&populate=deep  ',
            url: 'https://www.fieldpulse.com/company/partners/{slug}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/partners?filters[slug][$eq]={slug}&populate=deep ',
            url: 'https://www.fieldpulse.com/company/partners/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::podcast.podcast',
          draft: {
            // url: 'http://localhost:1337/api/podcasts/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/podcast/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/podcasts/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/podcast/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::product-feature.product-feature',
          draft: {
            // url: 'http://localhost:1337/api/product-features/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/product-feature/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/product-features/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/product-feature/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::product-feature-tab.product-feature-tab',
          draft: {
            // url: 'http://localhost:1337/api/product-feature-tabs/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/product-feature-tab/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/product-feature-tabs/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/product-feature-tab/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::feature.feature',
          draft: {
            // url: 'http://localhost:1337/api/features?publicationState=preview&filters[slug][$eq]={slug}&populate=deep  ',
            url: 'https://www.fieldpulse.com/features/{slug}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/features?filters[slug][$eq]={slug}&populate=deep ',
            url: 'https://www.fieldpulse.com/features/{slug}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::small-customer-quote-card.small-customer-quote-card',
          draft: {
            // url: 'http://localhost:1337/api/small-customer-quote-cards/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/small-customer-quote-card/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/small-customer-quote-cards/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/small-customer-quote-card/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::small-customer-quotes-tag.small-customer-quotes-tag',
          draft: {
            // url: 'http://localhost:1337/api/small-customer-quotes-tags/{id}?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/small-customer-quotes-tag/{id}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/small-customer-quotes-tags/{id}?populate=deep ',
            url: 'https://www.fieldpulse.com/small-customer-quotes-tag/{id}',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::customer-storie-page.customer-storie-page',
          draft: {
            // url: 'http://localhost:1337/api/customer-storie-page?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/customer-storie-page?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/customer-storie-page?populate=deep  ',
            url: 'https://www.fieldpulse.com/customer-storie-page',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::customer-success-agreement.customer-success-agreement',
          draft: {
            // url: 'http://localhost:1337/api/customer-success-agreement?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/customer-success-agreement?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/customer-success-agreement?populate=deep  ',
            url: 'https://www.fieldpulse.com/customer-success-agreement',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::faq.faq',
          draft: {
            // url: 'http://localhost:1337/api/faq?publicationState=preview&populate=deep  ',
            url: 'https://www.fieldpulse.com/faq?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/faq?populate=deep ',
            url: 'https://www.fieldpulse.com/faq',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::footer.footer',
          draft: {
            // url: 'http://localhost:1337/api/footer?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/footer?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/footer',
            url: 'https://www.fieldpulse.com/footer',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::global.global',
          draft: {
            // url: 'http://localhost:1337/api/global?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/global?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/global',
            url: 'https://www.fieldpulse.com/global',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::home.home',
          draft: {
            // url: 'http://localhost:1337/api/home?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/home?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/home',
            url: 'https://www.fieldpulse.com/home',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::mobile-app.mobile-app',
          draft: {
            // url: 'http://localhost:1337/api/mobile-app?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/mobile-app?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/mobile-app',
            url: 'https://www.fieldpulse.com/mobile-app',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::our-mission.our-mission',
          draft: {
            // url: 'http://localhost:1337/api/our-mission?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/company?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/our-mission',
            url: 'https://www.fieldpulse.com/company',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::partners-single.partners-single',
          draft: {
            // url: 'http://localhost:1337/api/partners-single?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/partners-single?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/partners-single',
            url: 'https://www.fieldpulse.com/partners-single',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::podcast-single.podcast-single',
          draft: {
            // url: 'http://localhost:1337/api/podcast-single?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/podcast-single?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/podcast-single',
            url: 'https://www.fieldpulse.com/podcast-single',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::pricing.pricing',
          draft: {
            // url: 'http://localhost:1337/api/pricing?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/pricing?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/pricing',
            url: 'https://www.fieldpulse.com/pricing',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::privacy-policy.privacy-policy',
          draft: {
            // url: 'http://localhost:1337/api/privacy-policy?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/privacy-policy?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/privacy-policy',
            url: 'https://www.fieldpulse.com/privacy-policy',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::product.product',
          draft: {
            // url: 'http://localhost:1337/api/product?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/product?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/product',
            url: 'https://www.fieldpulse.com/product',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::referral.referral',
          draft: {
            // url: 'http://localhost:1337/api/referral?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/company/referrals?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/referral',
            url: 'https://www.fieldpulse.com/company/referrals',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::resource.resource',
          draft: {
            // url: 'http://localhost:1337/api/resource?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/resource?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/resource',
            url: 'https://www.fieldpulse.com/resource',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::solutions-single.solutions-single',
          draft: {
            // url: 'http://localhost:1337/api/solutions-single?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/solutions-single?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/solutions-single',
            url: 'https://www.fieldpulse.com/solutions-single',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::terms-of-service.terms-of-service',
          draft: {
            // url: 'http://localhost:1337/api/terms-of-service?publicationState=preview&populate=deep ',
            url: 'https://www.fieldpulse.com/terms-of-service?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/terms-of-service',
            url: 'https://www.fieldpulse.com/terms-of-service',
            openTarget: '_blank',
          },
        },
        {
          uid: 'api::youtube.youtube',
          draft: {
            // url: 'http://localhost:1337/api/youtube?publicationState=preview&filters[slug][$eq]={slug}&populate=deep  ',
            url: 'https://www.fieldpulse.com/youtube/{slug}?preview=true',
            query: {},
            openTarget: '_blank',
            alwaysVisible: true,
          },
          published: {
            // url: 'http://localhost:1337/api/youtube?filters[slug][$eq]={slug}&populate=deep ',
            url: 'https://www.fieldpulse.com/youtube/{slug}',
            openTarget: '_blank',
          },
        },
      ],
    },
  },
  // upload: {
  //   config: {
  //     providerOptions: {
  //       localServer: {
  //         maxage: 300000,
  //       },
  //     },
  //   },
  // },

  //?filters[publishedAt][$null]=false 

  // "preview-button": {
  //   config: {
  //     contentTypes: [  
  //       {
  //         uid: "api::custom-landing-page.custom-landing-page",
  //         draft: {
  //           url: "https://fieldpulse.com/preview",
  //           query: {
  //             type: "page",
  //             slug: "{slug}",
  //           },
  //         },
  //         published: {
  //           url: "https://fieldpulse.com/{slug}",
  //         },
  //       },
  //     ],
  //   },
  // },
});