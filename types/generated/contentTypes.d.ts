import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_sessions';
  info: {
    description: 'Session Manager storage';
    displayName: 'Session';
    name: 'Session';
    pluralName: 'sessions';
    singularName: 'session';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::session'> &
      Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiBlacklistBlacklist extends Struct.CollectionTypeSchema {
  collectionName: 'blacklists';
  info: {
    description: '';
    displayName: 'Blacklist';
    pluralName: 'blacklists';
    singularName: 'blacklist';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    blockedAt: Schema.Attribute.Date;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::blacklist.blacklist'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    reason: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<
      ['full_name', 'email', 'disposable_email', 'company', 'phone_number']
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    value: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
  };
}

export interface ApiBlogCategoryBlogCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'blog_categories';
  info: {
    description: '';
    displayName: 'Blog Category';
    pluralName: 'blog-categories';
    singularName: 'blog-category';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::blog-category.blog-category'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBlogPageBlogPage extends Struct.SingleTypeSchema {
  collectionName: 'blog_pages';
  info: {
    description: '';
    displayName: 'Blog Page';
    pluralName: 'blog-pages';
    singularName: 'blog-page';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'blogs.select-latest-single-blog',
        'blogs.select-all-blog',
        'layout.margin',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::blog-page.blog-page'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBlogBlog extends Struct.CollectionTypeSchema {
  collectionName: 'blogs';
  info: {
    description: '';
    displayName: 'Blog';
    pluralName: 'blogs';
    singularName: 'blog';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    blog_category: Schema.Attribute.Relation<
      'oneToOne',
      'api::blog-category.blog-category'
    >;
    canonical: Schema.Attribute.String;
    content: Schema.Attribute.Blocks;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    editor: Schema.Attribute.Component<'seo.editor', false>;
    excerpt: Schema.Attribute.Text;
    featured_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::blog.blog'> &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'seo.seo', false>;
    seo_plugin: Schema.Attribute.Component<'shared.seo', false>;
    slug: Schema.Attribute.UID;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBookDemoSuccessSingleBookDemoSuccessSingle
  extends Struct.SingleTypeSchema {
  collectionName: 'book_demo_successes';
  info: {
    description: '';
    displayName: 'Book Demo Success';
    pluralName: 'book-demo-successes';
    singularName: 'book-demo-success-single';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    components: Schema.Attribute.DynamicZone<
      [
        'book-demo.hero-block',
        'layout.margin',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::book-demo-success-single.book-demo-success-single'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBookDemoBookDemo extends Struct.SingleTypeSchema {
  collectionName: 'book_demos';
  info: {
    description: '';
    displayName: 'Book Demo';
    pluralName: 'book-demos';
    singularName: 'book-demo';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.book-demo-form',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'layout.margin',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'seo.editor',
        'seo.seo',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'shared.meta-social',
        'shared.seo',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    > &
      Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::book-demo.book-demo'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCareersCareers extends Struct.SingleTypeSchema {
  collectionName: 'careers_single';
  info: {
    description: '';
    displayName: 'Careers';
    pluralName: 'careers-single';
    singularName: 'careers';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'careers.hero-block',
        'partners.value-proposition-block',
        'global.title-description-image',
        'generic.text-and-image-content-block',
        'layout.margin',
        'careers.ready-to-join-our-crew',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'global.challenge-progress',
        'global.headline-text',
        'global.social-proof-component',
        'global.title-image',
        'generic.badges',
        'generic.richtext',
        'accordion.accordion-selected-features',
        'accordion.product-feat-tabs',
        'accordion.product-features-tabs-accordion-repeatable',
        'accordion.select-feature-tabs',
        'feature.challenge-progress-block',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.embeds-4-videos',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::careers.careers'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiComparisonPagesNewComparisonPagesNew
  extends Struct.CollectionTypeSchema {
  collectionName: 'comparison_pages_news';
  info: {
    description: '';
    displayName: 'Comparison_tables';
    pluralName: 'comparison-pages-news';
    singularName: 'comparison-pages-new';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    featured_categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::g2-categories-new.g2-categories-new'
    >;
    featured_competitors: Schema.Attribute.Relation<
      'oneToMany',
      'api::competitor-new.competitor-new'
    >;
    intro_text: Schema.Attribute.Blocks;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::comparison-pages-new.comparison-pages-new'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiComparisonComparison extends Struct.CollectionTypeSchema {
  collectionName: 'comparisons';
  info: {
    description: '';
    displayName: 'Comparison_Pages';
    pluralName: 'comparisons';
    singularName: 'comparison';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    Components: Schema.Attribute.DynamicZone<
      [
        'feature.info-hero-block',
        'comparison.comparison-card',
        'generic.image-block',
        'generic.text',
        'generic.text-url-description',
        'generic.badges',
        'generic.customer-story-slide',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.richtext',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'global.button',
        'global.challenge-progress',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.social-proof-component',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'comparison.comparison-table-repeatable',
        'comparison.testimonial-block-component-repeatable',
        'comparison.comparison-company-ratings-repeatable',
        'accordion.select-feature-tabs',
        'accordion.product-features-tabs-accordion-repeatable',
        'sliders.integration-card-slider',
        'sliders.solutions-slider',
        'sliders.small-customer-quote-slider',
        'shared.seo',
        'storylane-demo.storylane-embedded-video-component',
        'global.headline-text',
        'comparison.comparison-table-new',
        'layout.margin',
        'global.title-image',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::comparison.comparison'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCompetitorNewCompetitorNew
  extends Struct.CollectionTypeSchema {
  collectionName: 'competitor_news';
  info: {
    description: '';
    displayName: 'Competitor (New)';
    pluralName: 'competitor-news';
    singularName: 'competitor-new';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Blocks;
    g2_rating: Schema.Attribute.Component<
      'comparison.competitor-score-new',
      true
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::competitor-new.competitor-new'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    website_url: Schema.Attribute.String;
  };
}

export interface ApiContactUsContactUs extends Struct.SingleTypeSchema {
  collectionName: 'contact_uses';
  info: {
    description: '';
    displayName: 'Contact Us';
    pluralName: 'contact-uses';
    singularName: 'contact-us';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'company.hero-block',
        'company.contact-us-form',
        'global.cta-graphic',
        'layout.margin',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    > &
      Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::contact-us.contact-us'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiContractorCalculatorContractorCalculator
  extends Struct.SingleTypeSchema {
  collectionName: 'contractor_calculators';
  info: {
    description: '';
    displayName: 'Contractor Calculator';
    pluralName: 'contractor-calculators';
    singularName: 'contractor-calculator';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'layout.margin',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::contractor-calculator.contractor-calculator'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCookieCookie extends Struct.SingleTypeSchema {
  collectionName: 'cookies';
  info: {
    description: '';
    displayName: 'Cookie';
    pluralName: 'cookies';
    singularName: 'cookie';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::cookie.cookie'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCtaGraphicCtaGraphic extends Struct.CollectionTypeSchema {
  collectionName: 'cta_graphics';
  info: {
    description: '';
    displayName: 'CTAGraphic';
    pluralName: 'cta-graphics';
    singularName: 'cta-graphic';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    btn_left_text: Schema.Attribute.String;
    btn_left_url: Schema.Attribute.String;
    btn_right_text: Schema.Attribute.String;
    btn_right_url: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::cta-graphic.cta-graphic'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCustomLandingPageCustomLandingPage
  extends Struct.CollectionTypeSchema {
  collectionName: 'custom_landing_pages';
  info: {
    description: '';
    displayName: 'Custom landing page';
    pluralName: 'custom-landing-pages';
    singularName: 'custom-landing-page';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    custom_zone: Schema.Attribute.DynamicZone<
      [
        'global.product-feature-block',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'feature.challenge-progress-block',
        'global.social-proof-component',
        'feature.info-hero-block',
        'global.button',
        'global.challenge-progress',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'layout.margin',
        'accordion.product-features-tabs-accordion-repeatable',
        'global.headline-text',
        'comparison.card',
        'comparison.comparison-card',
        'comparison.comparison-company-ratings-repeatable',
        'comparison.comparison-company-ratings',
        'comparison.comparison-rating',
        'comparison.comparison-table-new',
        'comparison.comparison-table-repeatable',
        'comparison.comparison-table',
        'comparison.competitor-score-new',
        'comparison.table-data-new',
        'comparison.table-data',
        'comparison.testimonial-block-component-repeatable',
        'comparison.testimonial-block-component',
        'comparison.testimonial',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.supercharge-your-experience',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
        'global.values-block-v2',
        'global.resources-bento-component-v2',
        'global.homepage-hero-centered',
        'global.in-line-cta',
        'global.feature-tabs-ui-images',
        'global.embed-4-videos-v2',
        'global.customer-video-carousel',
        'global.2-column-content',
        'faq.faq-block-structured',
        'cta.in-line-large-cta',
        'blogs.related-blogs',
        'global.customer-logo-carousel',
      ]
    >;
    Follow: Schema.Attribute.Enumeration<['Yes', 'No']> &
      Schema.Attribute.DefaultTo<'Yes'>;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::custom-landing-page.custom-landing-page'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    new_nav: Schema.Attribute.Boolean;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    v2: Schema.Attribute.Boolean;
  };
}

export interface ApiCustomerCompanyCustomerCompany
  extends Struct.CollectionTypeSchema {
  collectionName: 'customer_companies';
  info: {
    description: '';
    displayName: 'Customer Company';
    pluralName: 'customer-companies';
    singularName: 'customer-company';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    company: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer_individual: Schema.Attribute.Relation<
      'oneToOne',
      'api::customer-individual.customer-individual'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-company.customer-company'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images'>;
    publishedAt: Schema.Attribute.DateTime;
    quote_text: Schema.Attribute.Text;
    testimonial_quote: Schema.Attribute.Blocks;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    website: Schema.Attribute.String;
  };
}

export interface ApiCustomerContentCustomerContent
  extends Struct.CollectionTypeSchema {
  collectionName: 'customer_contents';
  info: {
    description: '';
    displayName: 'Customer Content';
    pluralName: 'customer-contents';
    singularName: 'customer-content';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Clip_Thumbnail: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    company: Schema.Attribute.Relation<
      'oneToOne',
      'api::customer-company.customer-company'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer_individual: Schema.Attribute.Relation<
      'oneToOne',
      'api::customer-individual.customer-individual'
    >;
    display_company: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    display_name: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    features: Schema.Attribute.Relation<'oneToOne', 'api::feature.feature'>;
    headshot_override: Schema.Attribute.Media<'images'>;
    industries: Schema.Attribute.Relation<
      'oneToOne',
      'api::industry-card.industry-card'
    >;
    integrations: Schema.Attribute.Relation<
      'oneToOne',
      'api::partnersall.partnersall'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-content.customer-content'
    > &
      Schema.Attribute.Private;
    metrics: Schema.Attribute.Component<
      'global.performance-metrics-block',
      true
    >;
    publishedAt: Schema.Attribute.DateTime;
    quote_text: Schema.Attribute.Text;
    solutions: Schema.Attribute.Relation<'oneToOne', 'api::solution.solution'>;
    thumbnail: Schema.Attribute.Media<'images'>;
    type: Schema.Attribute.Enumeration<['QuoteCard', 'VideoClip']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    VideoClip: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface ApiCustomerIndividualCustomerIndividual
  extends Struct.CollectionTypeSchema {
  collectionName: 'customer_individuals';
  info: {
    description: '';
    displayName: 'Customer Individual';
    pluralName: 'customer-individuals';
    singularName: 'customer-individual';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    company: Schema.Attribute.Relation<
      'oneToOne',
      'api::customer-company.customer-company'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    headshot: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-individual.customer-individual'
    > &
      Schema.Attribute.Private;
    Name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    Title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCustomerStoriePageCustomerStoriePage
  extends Struct.SingleTypeSchema {
  collectionName: 'customer_storie_pages';
  info: {
    description: '';
    displayName: 'Customer Storie Page';
    pluralName: 'customer-storie-pages';
    singularName: 'customer-storie-page';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'faq.hero-block-without-image',
        'customer-storie.customer-storie-block',
        'layout.margin',
        'global.numbers',
        'global.logos-carousel',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-storie-page.customer-storie-page'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCustomerStorySliderCustomerStorySlider
  extends Struct.CollectionTypeSchema {
  collectionName: 'customer_story_sliders';
  info: {
    description: '';
    displayName: 'Customer Story Slider';
    pluralName: 'customer-story-sliders';
    singularName: 'customer-story-slider';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    globalslides: Schema.Attribute.Component<
      'global.customer-story-slider',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-story-slider.customer-story-slider'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCustomerSuccessAgreementCustomerSuccessAgreement
  extends Struct.SingleTypeSchema {
  collectionName: 'customer_success_agreements';
  info: {
    description: '';
    displayName: 'Customer Success Agreement';
    pluralName: 'customer-success-agreements';
    singularName: 'customer-success-agreement';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    components: Schema.Attribute.DynamicZone<
      ['global.cta-graphic', 'seo.editor', 'seo.seo']
    >;
    cover_desktop: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    cover_mobile: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-success-agreement.customer-success-agreement'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    text_content: Schema.Attribute.Blocks;
    title_big: Schema.Attribute.String & Schema.Attribute.Required;
    title_small: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCustomerCustomer extends Struct.CollectionTypeSchema {
  collectionName: 'customers';
  info: {
    description: '';
    displayName: 'Customer';
    pluralName: 'customers';
    singularName: 'customer';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    case_study_CTA: Schema.Attribute.Enumeration<
      ['Watch', 'Read', 'Learn More']
    >;
    case_study_link: Schema.Attribute.String;
    company: Schema.Attribute.String & Schema.Attribute.Required;
    company_logo: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    company_size: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer_headshot_large: Schema.Attribute.Media<
      'images' | 'videos' | 'audios' | 'files'
    >;
    customer_name: Schema.Attribute.String & Schema.Attribute.Required;
    customer_photo: Schema.Attribute.Media<'images'>;
    customer_since: Schema.Attribute.String;
    customer_title: Schema.Attribute.String & Schema.Attribute.Required;
    has_case_study: Schema.Attribute.Boolean;
    has_quote: Schema.Attribute.Boolean;
    has_video: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer.customer'
    > &
      Schema.Attribute.Private;
    media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    performance_metrics_block: Schema.Attribute.Component<
      'global.performance-metrics-block',
      true
    >;
    publishedAt: Schema.Attribute.DateTime;
    short_quote: Schema.Attribute.String;
    solutions: Schema.Attribute.Relation<'oneToMany', 'api::solution.solution'>;
    testimonial_quote: Schema.Attribute.Blocks;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    Video_Testimonial_block: Schema.Attribute.Component<
      'global.video-testimonial-block',
      false
    >;
  };
}

export interface ApiFaqSFaqS extends Struct.CollectionTypeSchema {
  collectionName: 'faqs_s';
  info: {
    description: '';
    displayName: 'FAQs';
    pluralName: 'faqs-s';
    singularName: 'faq-s';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Answer: Schema.Attribute.Blocks;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::faq-s.faq-s'> &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    Question: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFaqFaq extends Struct.SingleTypeSchema {
  collectionName: 'faqs';
  info: {
    description: '';
    displayName: 'Faq';
    pluralName: 'faqs';
    singularName: 'faq';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'faq.hero-block-without-image',
        'layout.margin',
        'faq.small-faq-block',
        'faq.content-cta-block',
        'resources.select-latest-article',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.faqs',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::faq.faq'> &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFeatureFeature extends Struct.CollectionTypeSchema {
  collectionName: 'features';
  info: {
    description: '';
    displayName: 'Product Features';
    pluralName: 'features';
    singularName: 'feature';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'feature.info-hero-block',
        'layout.margin',
        'global.product-feature-block',
        'feature.small-faq-block',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'global.social-proof-component',
        'feature.challenge-progress-block',
        'shared.seo',
        'accordion.product-features-tabs-accordion-repeatable',
        'global.headline-text',
        'storylane-demo.storylane-embedded-video-component',
        'sliders.integration-card-slider',
        'sliders.small-customer-quote-slider',
        'sliders.solutions-slider',
        'sliders.testimonial-box',
        'comparison.card',
        'comparison.comparison-card',
        'comparison.comparison-company-ratings-repeatable',
        'comparison.comparison-company-ratings',
        'comparison.comparison-rating',
        'comparison.comparison-table-new',
        'comparison.comparison-table-repeatable',
        'comparison.comparison-table',
        'comparison.competitor-score-new',
        'comparison.table-data-new',
        'comparison.table-data',
        'comparison.testimonial-block-component-repeatable',
        'comparison.testimonial-block-component',
        'comparison.testimonial',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    feature_icon_navy: Schema.Attribute.Media<'images'>;
    feature_icon_white: Schema.Attribute.Media<'images'>;
    feature_name: Schema.Attribute.String;
    feature_snippet: Schema.Attribute.Media<'images' | 'files'>;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::feature.feature'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    page_type: Schema.Attribute.Enumeration<['customers', 'external']> &
      Schema.Attribute.DefaultTo<'external'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String;
  };
}

export interface ApiFooterFooter extends Struct.SingleTypeSchema {
  collectionName: 'footers';
  info: {
    description: '';
    displayName: 'Footer';
    pluralName: 'footers';
    singularName: 'footer';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    apple_url: Schema.Attribute.String & Schema.Attribute.Required;
    company: Schema.Attribute.Component<'generic.text-url-description', true>;
    company_address: Schema.Attribute.Text;
    comparisons: Schema.Attribute.Component<
      'generic.text-url-description',
      true
    >;
    copyright_notice: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_background_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cta_description: Schema.Attribute.String;
    cta_left_text: Schema.Attribute.String;
    cta_left_url: Schema.Attribute.String;
    cta_right_text: Schema.Attribute.String;
    cta_right_url: Schema.Attribute.String;
    cta_title: Schema.Attribute.String;
    features: Schema.Attribute.Component<'generic.text-url-description', true>;
    google_url: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::footer.footer'
    > &
      Schema.Attribute.Private;
    location_address: Schema.Attribute.String & Schema.Attribute.Required;
    location_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    phones: Schema.Attribute.Component<'generic.text-url-description', true>;
    privacy_url: Schema.Attribute.String;
    product: Schema.Attribute.Component<'generic.text-url-description', true>;
    publishedAt: Schema.Attribute.DateTime;
    resources: Schema.Attribute.Component<'generic.text-url-description', true>;
    socials: Schema.Attribute.Component<'generic.image-text-url', true>;
    solutions: Schema.Attribute.Component<'generic.text-url-description', true>;
    terms_url: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    with_cta: Schema.Attribute.Boolean;
  };
}

export interface ApiG2CategoriesNewG2CategoriesNew
  extends Struct.CollectionTypeSchema {
  collectionName: 'g2_categories_news';
  info: {
    description: '';
    displayName: 'Comparison_G2 Categories';
    pluralName: 'g2-categories-news';
    singularName: 'g2-categories-new';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Blocks;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::g2-categories-new.g2-categories-new'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiGlobalGlobal extends Struct.SingleTypeSchema {
  collectionName: 'globals';
  info: {
    description: '';
    displayName: 'Header';
    pluralName: 'globals';
    singularName: 'global';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::global.global'
    > &
      Schema.Attribute.Private;
    nav_company_description: Schema.Attribute.Text & Schema.Attribute.Required;
    nav_company_list_text: Schema.Attribute.String & Schema.Attribute.Required;
    nav_company_more_text: Schema.Attribute.String & Schema.Attribute.Required;
    nav_company_overview: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    nav_company_title: Schema.Attribute.String & Schema.Attribute.Required;
    nav_feature_highlight_button: Schema.Attribute.Component<
      'global.button',
      false
    >;
    nav_feature_highlight_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    nav_feature_highlight_subtitle: Schema.Attribute.String;
    nav_feature_highlight_title: Schema.Attribute.String &
      Schema.Attribute.Required;
    nav_product_description: Schema.Attribute.Text & Schema.Attribute.Required;
    nav_product_list_text: Schema.Attribute.String & Schema.Attribute.Required;
    nav_product_more_text: Schema.Attribute.String & Schema.Attribute.Required;
    nav_resources_description: Schema.Attribute.Text &
      Schema.Attribute.Required;
    nav_resources_list_text: Schema.Attribute.String &
      Schema.Attribute.Required;
    nav_resources_more_text: Schema.Attribute.String &
      Schema.Attribute.Required;
    nav_resources_overview: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    nav_resources_title: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHeaderV2HeaderV2 extends Struct.SingleTypeSchema {
  collectionName: 'header_v2s';
  info: {
    displayName: 'Header V2';
    pluralName: 'header-v2s';
    singularName: 'header-v2';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_button: Schema.Attribute.Component<'cta.cta-button', true>;
    internal_name: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::header-v2.header-v2'
    > &
      Schema.Attribute.Private;
    logo_dark: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    logo_light: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    nav_items: Schema.Attribute.Component<'menu.nav-items', true>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHomeHome extends Struct.SingleTypeSchema {
  collectionName: 'homes';
  info: {
    description: '';
    displayName: 'Home';
    pluralName: 'homes';
    singularName: 'home';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'global.hero-block-large',
        'global.logos-carousel',
        'global.product-summary-block',
        'global.large-testimonial-image-left-block',
        'global.numbers',
        'global.product-feature',
        'global.large-testimonial-image-right',
        'global.three-cta-blocks',
        'layout.margin',
        'global.embedded-video',
        'global.customer-story-slider',
        'global.cta-graphic',
        'global.hero-block-medium',
        'global.integrations',
        'global.product-core-features',
        'global.value-proposition-white',
        'seo.seo',
        'seo.editor',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-medium-bullet-point',
        'global.icon-box',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.single-title',
        'global.title-description-image',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'shared.seo',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'global.social-proof-component',
        'feature.challenge-progress-block',
        'accordion.product-features-tabs-accordion-repeatable',
        'storylane-demo.storylane-embedded-video-component',
        'global.challenge-progress',
        'global.headline-text',
        'global.title-image',
        'generic.badges',
        'generic.richtext',
        'global.responsive-hero-block',
        'global.trusted-by-logos-with-hover-quote-card',
        'global.customers-show-case',
        'global.embeds-4-videos',
        'global.resources-bento-component',
        'feature.simple-feature-tabs',
        'global.values-block',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
        'global.homepage-hero-centered',
        'global.customer-logo-carousel',
        'global.feature-tabs-ui-images',
        'cta.in-line-large-cta',
        'global.2-column-content',
        'global.customer-video-carousel',
        'global.in-line-cta',
        'faq.faq-block-structured',
        'blogs.related-blogs',
        'global.values-block-v2',
        'global.resources-bento-component-v2',
        'global.embed-4-videos-v2',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::home.home'> &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    new_nav: Schema.Attribute.Boolean;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    v2: Schema.Attribute.Boolean;
  };
}

export interface ApiIndustryCardIndustryCard
  extends Struct.CollectionTypeSchema {
  collectionName: 'industry_cards';
  info: {
    description: '';
    displayName: 'Industry Card';
    pluralName: 'industry-cards';
    singularName: 'industry-card';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    caption_text: Schema.Attribute.Blocks;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    industry_thumbnail: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::industry-card.industry-card'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    solution_title: Schema.Attribute.Blocks;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiIntegrationPartnerCardIntegrationPartnerCard
  extends Struct.CollectionTypeSchema {
  collectionName: 'integration_partner_cards';
  info: {
    description: '';
    displayName: 'Integration / Partner Card';
    pluralName: 'integration-partner-cards';
    singularName: 'integration-partner-card';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    caption: Schema.Attribute.Blocks;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::integration-partner-card.integration-partner-card'
    > &
      Schema.Attribute.Private;
    partner_logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    partner_name: Schema.Attribute.Blocks;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiMobileAppMobileApp extends Struct.SingleTypeSchema {
  collectionName: 'mobile_apps';
  info: {
    description: '';
    displayName: 'Mobile App';
    pluralName: 'mobile-apps';
    singularName: 'mobile-app';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature',
        'layout.margin',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'mobile-app.mobile-product-feature-data',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::mobile-app.mobile-app'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiNavCompanyNavCompany extends Struct.CollectionTypeSchema {
  collectionName: 'nav_companies';
  info: {
    description: '';
    displayName: 'Nav - Company';
    pluralName: 'nav-companies';
    singularName: 'nav-company';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::nav-company.nav-company'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ApiNavFeatureNavFeature extends Struct.CollectionTypeSchema {
  collectionName: 'nav_features';
  info: {
    description: '';
    displayName: 'Nav - Product';
    pluralName: 'nav-features';
    singularName: 'nav-feature';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::nav-feature.nav-feature'
    > &
      Schema.Attribute.Private;
    pageurl: Schema.Attribute.Relation<'oneToOne', 'api::feature.feature'>;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiNavResourceNavResource extends Struct.CollectionTypeSchema {
  collectionName: 'nav_resources';
  info: {
    description: '';
    displayName: 'Nav - Resource';
    pluralName: 'nav-resources';
    singularName: 'nav-resource';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::nav-resource.nav-resource'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ApiNavSolutionNavSolution extends Struct.CollectionTypeSchema {
  collectionName: 'nav_solutions';
  info: {
    description: '';
    displayName: 'Nav - Solution';
    pluralName: 'nav-solutions';
    singularName: 'nav-solution';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    industry: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::nav-solution.nav-solution'
    > &
      Schema.Attribute.Private;
    pageurl: Schema.Attribute.Relation<'oneToOne', 'api::solution.solution'>;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiOurMissionOurMission extends Struct.SingleTypeSchema {
  collectionName: 'our_missions';
  info: {
    description: '';
    displayName: 'Our Mission';
    pluralName: 'our-missions';
    singularName: 'our-mission';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'global.hero-block-medium',
        'global.value-proposition-white',
        'global.numbers',
        'global.logos-carousel',
        'global.cta-graphic',
        'layout.margin',
        'global.product-feature-block',
        'generic.image-block',
        'company.leadership-slider',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::our-mission.our-mission'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPartnersSinglePartnersSingle
  extends Struct.SingleTypeSchema {
  collectionName: 'partners_singles';
  info: {
    description: '';
    displayName: 'Partners';
    pluralName: 'partners-singles';
    singularName: 'partners-single';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'partners.hero-block-partners',
        'partners.tab-block',
        'partners.value-proposition-block',
        'partners.feature-block-data',
        'partners.join-partner-program',
        'layout.margin',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-data',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'podcasts.select-latest-single-podcast',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::partners-single.partners-single'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPartnersallPartnersall extends Struct.CollectionTypeSchema {
  collectionName: 'partners';
  info: {
    description: '';
    displayName: 'Partners';
    pluralName: 'partners';
    singularName: 'partnersall';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'global.hero-block-image',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'careers.hero-block',
        'book-demo.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'layout.margin',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'seo.editor',
        'seo.seo',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'global.social-proof-component',
        'feature.challenge-progress-block',
        'shared.seo',
        'accordion.product-features-tabs-accordion-repeatable',
        'global.headline-text',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::partnersall.partnersall'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPodcastSinglePodcastSingle extends Struct.SingleTypeSchema {
  collectionName: 'podcasts_single';
  info: {
    description: '';
    displayName: 'Podcasts';
    pluralName: 'podcasts-single';
    singularName: 'podcast-single';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    components: Schema.Attribute.DynamicZone<
      [
        'podcasts.select-latest-single-podcast',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'layout.margin',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Blocks;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::podcast-single.podcast-single'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPodcastPodcast extends Struct.CollectionTypeSchema {
  collectionName: 'podcasts';
  info: {
    description: '';
    displayName: 'Podcast';
    pluralName: 'podcasts';
    singularName: 'podcast';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    byname: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    listennow_url: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::podcast.podcast'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPricingPricing extends Struct.SingleTypeSchema {
  collectionName: 'pricings';
  info: {
    description: '';
    displayName: 'Pricing';
    pluralName: 'pricings';
    singularName: 'pricing';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'pricing.supercharge-your-experience',
        'global.hero-block-medium-bullet-point',
        'layout.margin',
        'global.cta-graphic-with-image',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'global.social-proof-component',
        'feature.challenge-progress-block',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::pricing.pricing'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPrivacyPolicyPrivacyPolicy extends Struct.SingleTypeSchema {
  collectionName: 'privacy_policies';
  info: {
    description: '';
    displayName: 'Privacy Policy';
    pluralName: 'privacy-policies';
    singularName: 'privacy-policy';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    components: Schema.Attribute.DynamicZone<
      ['global.cta-graphic', 'seo.editor', 'seo.seo']
    >;
    cover_desktop: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    cover_mobile: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::privacy-policy.privacy-policy'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    text_content: Schema.Attribute.RichText & Schema.Attribute.Required;
    title_big: Schema.Attribute.String & Schema.Attribute.Required;
    title_small: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiProductFeatureTabProductFeatureTab
  extends Struct.CollectionTypeSchema {
  collectionName: 'product_feature_tabs';
  info: {
    description: '';
    displayName: 'Product Feature Tab';
    pluralName: 'product-feature-tabs';
    singularName: 'product-feature-tab';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    feature_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    feature_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    feature_title: Schema.Attribute.String;
    Industry_feature_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::product-feature-tab.product-feature-tab'
    > &
      Schema.Attribute.Private;
    long_caption: Schema.Attribute.Blocks;
    publishedAt: Schema.Attribute.DateTime;
    short_caption: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiProductFeatureProductFeature
  extends Struct.CollectionTypeSchema {
  collectionName: 'product_features';
  info: {
    description: '';
    displayName: 'Product Feature Menu';
    pluralName: 'product-features';
    singularName: 'product-feature';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    columns: Schema.Attribute.Enumeration<['c1', 'c2', 'c3']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'c3'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    image_desktop: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    image_mobile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    is_cover: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::product-feature.product-feature'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiProductProduct extends Struct.SingleTypeSchema {
  collectionName: 'products';
  info: {
    description: '';
    displayName: 'Product';
    pluralName: 'products';
    singularName: 'product';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.hero-block-large',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-feature',
        'global.product-summary-block',
        'global.three-cta-blocks',
        'global.hero-block-medium',
        'global.value-proposition-white',
        'layout.margin',
        'global.product-core-features',
        'global.integrations',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'book-demo.hero-block',
        'blogs.select-latest-single-blog',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-medium-bullet-point',
        'global.icon-box',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.single-title',
        'global.title-description-image',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'global.social-proof-component',
        'feature.challenge-progress-block',
        'accordion.product-features-tabs-accordion-repeatable',
        'storylane-demo.storylane-embedded-video-component',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::product.product'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiReferralReferral extends Struct.SingleTypeSchema {
  collectionName: 'referrals';
  info: {
    description: '';
    displayName: 'Referral';
    pluralName: 'referrals';
    singularName: 'referral';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    components: Schema.Attribute.DynamicZone<
      [
        'company.text-block',
        'company.two-column-text-block',
        'global.hero-block-medium',
        'global.cta-graphic',
        'layout.margin',
        'company.referral-form',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-cta-graphic',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::referral.referral'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiResourceResource extends Struct.SingleTypeSchema {
  collectionName: 'resources';
  info: {
    description: '';
    displayName: 'Resource';
    pluralName: 'resources';
    singularName: 'resource';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'resources.hero-resources',
        'layout.margin',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-webinars',
        'resources.select-latest-youtube',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'solution.solutions-feature-with-category',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::resource.resource'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiResourcesBentoResourcesBento
  extends Struct.CollectionTypeSchema {
  collectionName: 'resources_bentos';
  info: {
    description: '';
    displayName: 'Resources_Bento';
    pluralName: 'resources-bentos';
    singularName: 'resources-bento';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    box_category: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    CTA_button: Schema.Attribute.Enumeration<
      ['LEARN', 'READ', 'WATCH', 'LISTEN']
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::resources-bento.resources-bento'
    > &
      Schema.Attribute.Private;
    Placement: Schema.Attribute.Enumeration<
      [
        'vertical_312x670',
        'horizontal_904x312',
        'rectangle_430x312',
        'square_312x312',
      ]
    >;
    publishedAt: Schema.Attribute.DateTime;
    text_color: Schema.Attribute.Enumeration<['navy', 'white']>;
    Thumbnail: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Title_text: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String;
  };
}

export interface ApiSmallCustomerQuoteCardSmallCustomerQuoteCard
  extends Struct.CollectionTypeSchema {
  collectionName: 'small_customer_quote_cards';
  info: {
    description: '';
    displayName: 'Small Customer Quote Cards';
    pluralName: 'small-customer-quote-cards';
    singularName: 'small-customer-quote-card';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer_logo: Schema.Attribute.Media<'images'>;
    customer_name: Schema.Attribute.String;
    customer_title_or_company: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::small-customer-quote-card.small-customer-quote-card'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    quote_text: Schema.Attribute.Blocks;
    small_customer_quotes_tag: Schema.Attribute.Relation<
      'oneToOne',
      'api::small-customer-quotes-tag.small-customer-quotes-tag'
    >;
    third_party_verification_logo: Schema.Attribute.Media<'images', true>;
    third_party_verification_text: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSmallCustomerQuotesTagSmallCustomerQuotesTag
  extends Struct.CollectionTypeSchema {
  collectionName: 'small_customer_quotes_tags';
  info: {
    description: '';
    displayName: 'Small Customer Quotes Tags';
    pluralName: 'small-customer-quotes-tags';
    singularName: 'small-customer-quotes-tag';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::small-customer-quotes-tag.small-customer-quotes-tag'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    tag_description: Schema.Attribute.String;
    tag_name: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSolutionByIndustryFeatureSolutionByIndustryFeature
  extends Struct.CollectionTypeSchema {
  collectionName: 'solution_by_industry_features';
  info: {
    description: '';
    displayName: 'Solution by Industry Feature';
    pluralName: 'solution-by-industry-features';
    singularName: 'solution-by-industry-feature';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    bullet_list: Schema.Attribute.Component<'global.single-title', true>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solution-by-industry-feature.solution-by-industry-feature'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    solutions_industry_category: Schema.Attribute.Relation<
      'oneToOne',
      'api::solutions-industry-category.solutions-industry-category'
    >;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSolutionSolution extends Struct.CollectionTypeSchema {
  collectionName: 'solutions';
  info: {
    description: '';
    displayName: 'Solution';
    pluralName: 'solutions';
    singularName: 'solution';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'global.hero-block-image',
        'solution.select-testimonial-by-industry',
        'global.product-feature-block',
        'layout.margin',
        'feature.small-faq-block',
        'global.global-cta-graphic',
        'solution.select-testimonial-by-industry-data',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'feature.info-hero-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.hero-block-medium',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.solutions-feature-with-category',
        'global.social-proof-component',
        'testimonials.large-testimonial-block',
        'feature.challenge-progress-block',
        'sliders.testimonial-slider',
        'shared.seo',
        'accordion.product-features-tabs-accordion-repeatable',
        'global.headline-text',
        'storylane-demo.storylane-embedded-video-component',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solution.solution'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSolutionsIndustryCategorySolutionsIndustryCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'solutions_industry_categories';
  info: {
    description: '';
    displayName: 'Solutions Industry Category';
    pluralName: 'solutions-industry-categories';
    singularName: 'solutions-industry-category';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solutions-industry-category.solutions-industry-category'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSolutionsSingleSolutionsSingle
  extends Struct.SingleTypeSchema {
  collectionName: 'solutions_singles';
  info: {
    description: '';
    displayName: 'Solutions';
    pluralName: 'solutions-singles';
    singularName: 'solutions-single';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      [
        'global.hero-block-medium',
        'layout.margin',
        'solution.solutions-feature-with-category',
        'global.global-cta-graphic',
        'seo.editor',
        'seo.seo',
        'blogs.select-all-blog',
        'blogs.select-latest-single-blog',
        'book-demo.hero-block',
        'careers.hero-block',
        'careers.ready-to-join-our-crew',
        'careers.social-media',
        'company.contact-us-form',
        'company.hero-block',
        'company.leadership-slide',
        'company.leadership-slider',
        'company.referral-form',
        'company.text-block',
        'company.two-column-text-block',
        'contractor-calculato.hero-block',
        'contractor-calculato.section-calculations',
        'contractor-calculato.section-invoices-and-payment',
        'customer-storie.customer-storie-block',
        'customer-storie.customer-stories-data',
        'faq.content-cta-block',
        'faq.faqs',
        'faq.hero-block-without-image',
        'faq.small-faq-block',
        'generic.customer-story-slide',
        'generic.image-block',
        'generic.image-text-description-url',
        'generic.image-text-url',
        'generic.product-core-feature',
        'generic.product-feature-accordion',
        'generic.text-and-image-content-block',
        'generic.text-description',
        'generic.text-url-description',
        'generic.text',
        'feature.info-hero-block',
        'feature.small-faq-block',
        'global.button',
        'global.cta-graphic-with-image',
        'global.cta-graphic',
        'global.customer-story-slider',
        'global.embedded-video',
        'global.global-customer-story-slider',
        'global.hero-block-image',
        'global.hero-block-large',
        'global.hero-block-medium-bullet-point',
        'global.icon-box',
        'global.integrations',
        'global.large-testimonial-image-left-block',
        'global.large-testimonial-image-right',
        'global.logos-carousel',
        'global.numbers',
        'global.product-core-features',
        'global.product-feature-block-content',
        'global.product-feature-block',
        'global.product-feature',
        'global.product-summary-block',
        'global.single-title',
        'global.three-cta-blocks',
        'global.title-description-image',
        'global.value-proposition-white',
        'mobile-app.mobile-app-hero-block',
        'mobile-app.mobile-product-feature-data',
        'mobile-app.mobile-product-feature',
        'partners.feature-block-data',
        'partners.hero-block-partners',
        'partners.join-partner-program',
        'partners.product-feature-block-with-logo-data',
        'partners.tab-block',
        'partners.tab-data',
        'partners.value-proposition-block',
        'podcasts.hosted-by',
        'podcasts.select-all-podcast',
        'podcasts.select-latest-single-podcast',
        'pricing.supercharge-your-experience',
        'pricing.tab',
        'resources.hero-resources',
        'resources.select-latest-article',
        'resources.select-latest-podcast',
        'resources.select-latest-youtube',
        'resources.select-webinars',
        'solution.select-testimonial-by-industry-data',
        'solution.select-testimonial-by-industry',
        'testimonials.large-testimonial-block',
        'sliders.testimonial-slider',
        'global.social-proof-component',
        'feature.challenge-progress-block',
        'accordion.product-features-tabs-accordion-repeatable',
        'storylane-demo.storylane-embedded-video-component',
        'feature.simple-feature-tabs',
        'global.gated-tool',
        'pricing.pricing-package',
        'global.home-centered-hero-bullets',
      ]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    h1: Schema.Attribute.String;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solutions-single.solutions-single'
    > &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSolutionsTestimonialByIndustryDataSolutionsTestimonialByIndustryData
  extends Struct.CollectionTypeSchema {
  collectionName: 'solutions_testimonial_by_industry_datas';
  info: {
    description: '';
    displayName: 'Solutions Testimonial by Industrys';
    pluralName: 'solutions-testimonial-by-industry-datas';
    singularName: 'solutions-testimonial-by-industry-data';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    data_1_title: Schema.Attribute.String;
    data_1_value: Schema.Attribute.String;
    data_2_title: Schema.Attribute.String;
    data_2_value: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solutions-testimonial-by-industry-data.solutions-testimonial-by-industry-data'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    quote: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSolutionsTestimonialByIndustrySolutionsTestimonialByIndustry
  extends Struct.CollectionTypeSchema {
  collectionName: 'solutions_testimonial_by_industries';
  info: {
    description: '';
    displayName: 'Solutions Testimonial by Segment';
    pluralName: 'solutions-testimonial-by-industries';
    singularName: 'solutions-testimonial-by-industry';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    button_1: Schema.Attribute.Component<'global.button', false>;
    button_2: Schema.Attribute.Component<'global.button', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    data_1_title: Schema.Attribute.String;
    data_1_value: Schema.Attribute.String;
    data_2_title: Schema.Attribute.String;
    data_2_value: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solutions-testimonial-by-industry.solutions-testimonial-by-industry'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    publishedAt: Schema.Attribute.DateTime;
    quote: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiStorylaneEmbeddedVideoStorylaneEmbeddedVideo
  extends Struct.CollectionTypeSchema {
  collectionName: 'storylane_embedded_videos';
  info: {
    description: '';
    displayName: 'embeds';
    pluralName: 'storylane-embedded-videos';
    singularName: 'storylane-embedded-video';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    code: Schema.Attribute.RichText;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    demo_ID: Schema.Attribute.String;
    embed_type: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::storylane-embedded-video.storylane-embedded-video'
    > &
      Schema.Attribute.Private;
    oembed: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<'plugin::oembed.oembed'>;
    position: Schema.Attribute.Enumeration<
      [
        'default',
        'top-left',
        'top-right',
        'top-center',
        'middle-left',
        'middle-right',
        'middle-center',
        'bottom-left',
        'bottom-right',
        'bottom-center',
      ]
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_dimensions: Schema.Attribute.JSON;
  };
}

export interface ApiTaxonomyTermTaxonomyTerm
  extends Struct.CollectionTypeSchema {
  collectionName: 'taxonomy_terms';
  info: {
    description: '';
    displayName: 'Taxonomy Term';
    pluralName: 'taxonomy-terms';
    singularName: 'taxonomy-term';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    is_routable: Schema.Attribute.Boolean;
    linked_page_features: Schema.Attribute.Relation<
      'oneToOne',
      'api::feature.feature'
    >;
    linked_page_solutions: Schema.Attribute.Relation<
      'oneToOne',
      'api::solution.solution'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::taxonomy-term.taxonomy-term'
    > &
      Schema.Attribute.Private;
    meta_data: Schema.Attribute.JSON;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    taxonomy: Schema.Attribute.Relation<'oneToOne', 'api::taxonomy.taxonomy'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTaxonomyTaxonomy extends Struct.CollectionTypeSchema {
  collectionName: 'taxonomies';
  info: {
    description: '';
    displayName: 'Taxonomy';
    pluralName: 'taxonomies';
    singularName: 'taxonomy';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    is_routable: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::taxonomy.taxonomy'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    notes_internal: Schema.Attribute.RichText;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTermTerm extends Struct.CollectionTypeSchema {
  collectionName: 'terms';
  info: {
    description: '';
    displayName: 'Terms';
    pluralName: 'terms';
    singularName: 'term';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    canonical: Schema.Attribute.String;
    components: Schema.Attribute.DynamicZone<
      ['global.cta-graphic', 'seo.editor', 'seo.seo', 'shared.seo']
    >;
    cover_desktop: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    cover_mobile: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    index: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::term.term'> &
      Schema.Attribute.Private;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID;
    text_content_blocks: Schema.Attribute.Blocks;
    text_content_markdown: Schema.Attribute.RichText;
    title_big: Schema.Attribute.Text;
    title_small: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTermsOfServiceTermsOfService
  extends Struct.SingleTypeSchema {
  collectionName: 'terms_of_services';
  info: {
    description: '';
    displayName: 'Terms of Service';
    pluralName: 'terms-of-services';
    singularName: 'terms-of-service';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    components: Schema.Attribute.DynamicZone<
      ['global.cta-graphic', 'seo.editor', 'seo.seo']
    >;
    cover_desktop: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cover_mobile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::terms-of-service.terms-of-service'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    text_content: Schema.Attribute.RichText;
    title_big: Schema.Attribute.String;
    title_small: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiWebinarWebinar extends Struct.CollectionTypeSchema {
  collectionName: 'webinars';
  info: {
    description: '';
    displayName: 'Webinar';
    pluralName: 'webinars';
    singularName: 'webinar';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::webinar.webinar'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiYoutubeYoutube extends Struct.CollectionTypeSchema {
  collectionName: 'youtubes';
  info: {
    description: '';
    displayName: 'Youtube';
    pluralName: 'youtubes';
    singularName: 'youtube';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    'preview-button': {
      listViewColumn: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube.youtube'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.Text;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    videolink: Schema.Attribute.String;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginPublisherAction extends Struct.CollectionTypeSchema {
  collectionName: 'actions';
  info: {
    displayName: 'actions';
    pluralName: 'actions';
    singularName: 'action';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entityId: Schema.Attribute.String & Schema.Attribute.Required;
    entitySlug: Schema.Attribute.String & Schema.Attribute.Required;
    executeAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::publisher.action'
    > &
      Schema.Attribute.Private;
    mode: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.Text;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    desc: Schema.Attribute.RichText;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::blacklist.blacklist': ApiBlacklistBlacklist;
      'api::blog-category.blog-category': ApiBlogCategoryBlogCategory;
      'api::blog-page.blog-page': ApiBlogPageBlogPage;
      'api::blog.blog': ApiBlogBlog;
      'api::book-demo-success-single.book-demo-success-single': ApiBookDemoSuccessSingleBookDemoSuccessSingle;
      'api::book-demo.book-demo': ApiBookDemoBookDemo;
      'api::careers.careers': ApiCareersCareers;
      'api::comparison-pages-new.comparison-pages-new': ApiComparisonPagesNewComparisonPagesNew;
      'api::comparison.comparison': ApiComparisonComparison;
      'api::competitor-new.competitor-new': ApiCompetitorNewCompetitorNew;
      'api::contact-us.contact-us': ApiContactUsContactUs;
      'api::contractor-calculator.contractor-calculator': ApiContractorCalculatorContractorCalculator;
      'api::cookie.cookie': ApiCookieCookie;
      'api::cta-graphic.cta-graphic': ApiCtaGraphicCtaGraphic;
      'api::custom-landing-page.custom-landing-page': ApiCustomLandingPageCustomLandingPage;
      'api::customer-company.customer-company': ApiCustomerCompanyCustomerCompany;
      'api::customer-content.customer-content': ApiCustomerContentCustomerContent;
      'api::customer-individual.customer-individual': ApiCustomerIndividualCustomerIndividual;
      'api::customer-storie-page.customer-storie-page': ApiCustomerStoriePageCustomerStoriePage;
      'api::customer-story-slider.customer-story-slider': ApiCustomerStorySliderCustomerStorySlider;
      'api::customer-success-agreement.customer-success-agreement': ApiCustomerSuccessAgreementCustomerSuccessAgreement;
      'api::customer.customer': ApiCustomerCustomer;
      'api::faq-s.faq-s': ApiFaqSFaqS;
      'api::faq.faq': ApiFaqFaq;
      'api::feature.feature': ApiFeatureFeature;
      'api::footer.footer': ApiFooterFooter;
      'api::g2-categories-new.g2-categories-new': ApiG2CategoriesNewG2CategoriesNew;
      'api::global.global': ApiGlobalGlobal;
      'api::header-v2.header-v2': ApiHeaderV2HeaderV2;
      'api::home.home': ApiHomeHome;
      'api::industry-card.industry-card': ApiIndustryCardIndustryCard;
      'api::integration-partner-card.integration-partner-card': ApiIntegrationPartnerCardIntegrationPartnerCard;
      'api::mobile-app.mobile-app': ApiMobileAppMobileApp;
      'api::nav-company.nav-company': ApiNavCompanyNavCompany;
      'api::nav-feature.nav-feature': ApiNavFeatureNavFeature;
      'api::nav-resource.nav-resource': ApiNavResourceNavResource;
      'api::nav-solution.nav-solution': ApiNavSolutionNavSolution;
      'api::our-mission.our-mission': ApiOurMissionOurMission;
      'api::partners-single.partners-single': ApiPartnersSinglePartnersSingle;
      'api::partnersall.partnersall': ApiPartnersallPartnersall;
      'api::podcast-single.podcast-single': ApiPodcastSinglePodcastSingle;
      'api::podcast.podcast': ApiPodcastPodcast;
      'api::pricing.pricing': ApiPricingPricing;
      'api::privacy-policy.privacy-policy': ApiPrivacyPolicyPrivacyPolicy;
      'api::product-feature-tab.product-feature-tab': ApiProductFeatureTabProductFeatureTab;
      'api::product-feature.product-feature': ApiProductFeatureProductFeature;
      'api::product.product': ApiProductProduct;
      'api::referral.referral': ApiReferralReferral;
      'api::resource.resource': ApiResourceResource;
      'api::resources-bento.resources-bento': ApiResourcesBentoResourcesBento;
      'api::small-customer-quote-card.small-customer-quote-card': ApiSmallCustomerQuoteCardSmallCustomerQuoteCard;
      'api::small-customer-quotes-tag.small-customer-quotes-tag': ApiSmallCustomerQuotesTagSmallCustomerQuotesTag;
      'api::solution-by-industry-feature.solution-by-industry-feature': ApiSolutionByIndustryFeatureSolutionByIndustryFeature;
      'api::solution.solution': ApiSolutionSolution;
      'api::solutions-industry-category.solutions-industry-category': ApiSolutionsIndustryCategorySolutionsIndustryCategory;
      'api::solutions-single.solutions-single': ApiSolutionsSingleSolutionsSingle;
      'api::solutions-testimonial-by-industry-data.solutions-testimonial-by-industry-data': ApiSolutionsTestimonialByIndustryDataSolutionsTestimonialByIndustryData;
      'api::solutions-testimonial-by-industry.solutions-testimonial-by-industry': ApiSolutionsTestimonialByIndustrySolutionsTestimonialByIndustry;
      'api::storylane-embedded-video.storylane-embedded-video': ApiStorylaneEmbeddedVideoStorylaneEmbeddedVideo;
      'api::taxonomy-term.taxonomy-term': ApiTaxonomyTermTaxonomyTerm;
      'api::taxonomy.taxonomy': ApiTaxonomyTaxonomy;
      'api::term.term': ApiTermTerm;
      'api::terms-of-service.terms-of-service': ApiTermsOfServiceTermsOfService;
      'api::webinar.webinar': ApiWebinarWebinar;
      'api::youtube.youtube': ApiYoutubeYoutube;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::publisher.action': PluginPublisherAction;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
