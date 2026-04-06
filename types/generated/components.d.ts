import type { Schema, Struct } from '@strapi/strapi';

export interface AccordionAccordionSelectedFeatures
  extends Struct.ComponentSchema {
  collectionName: 'components_selected_product_feature_tabs';
  info: {
    description: '';
    displayName: 'Accordion Feature Tabs(Repeatable Component)';
  };
  attributes: {
    callout_data: Schema.Attribute.Component<'global.title-image', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    selected_feature_caption: Schema.Attribute.Blocks;
    selected_feature_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    selected_feature_title: Schema.Attribute.String;
  };
}

export interface AccordionProductFeatTabs extends Struct.ComponentSchema {
  collectionName: 'components_product_product_feature_tabs';
  info: {
    description: '';
    displayName: 'Product Feature Tab(Repeatable Component)';
  };
  attributes: {
    caption_on_tab: Schema.Attribute.String;
    feature_on_tab_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    feature_on_tab_title: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    selected_feature_on_tab_icon: Schema.Attribute.Media<'images'>;
    selected_tab_features: Schema.Attribute.Component<
      'accordion.accordion-selected-features',
      true
    >;
  };
}

export interface AccordionProductFeaturesTabsAccordionRepeatable
  extends Struct.ComponentSchema {
  collectionName: 'components_accordion_product_features_tabs_accordion_repeatable_s';
  info: {
    description: '';
    displayName: 'Product Features Tabs / Accordion (repeatable)';
  };
  attributes: {
    accordion_tabs: Schema.Attribute.Component<
      'accordion.select-feature-tabs',
      true
    >;
    component_color: Schema.Attribute.Enumeration<['grey', 'navy_blue']>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface AccordionSelectFeatureTabs extends Struct.ComponentSchema {
  collectionName: 'components_accordion_select_feature_tabs';
  info: {
    description: '';
    displayName: 'Select Feature Tabs';
  };
  attributes: {
    accordion_tabs_static: Schema.Attribute.Component<
      'accordion.product-feat-tabs',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sector_description: Schema.Attribute.String;
    sector_title: Schema.Attribute.String;
    tab: Schema.Attribute.String;
  };
}

export interface BlogsRelatedBlogs extends Struct.ComponentSchema {
  collectionName: 'components_blogs_related_blogs';
  info: {
    displayName: 'Related Blogs';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    blogs: Schema.Attribute.Relation<'oneToMany', 'api::blog.blog'>;
    desktop_padding_top_bottom: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    subheading: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface BlogsSelectAllBlog extends Struct.ComponentSchema {
  collectionName: 'components_blogs_select_all_blogs';
  info: {
    description: '';
    displayName: 'Select All Blog';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_all_blogs: Schema.Attribute.Relation<'oneToMany', 'api::blog.blog'>;
    title: Schema.Attribute.String;
  };
}

export interface BlogsSelectLatestSingleBlog extends Struct.ComponentSchema {
  collectionName: 'components_blogs_select_latest_single_blogs';
  info: {
    description: '';
    displayName: 'Select Latest Single Blog';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_latest_blog: Schema.Attribute.Relation<'oneToOne', 'api::blog.blog'>;
    title: Schema.Attribute.String;
  };
}

export interface BookDemoBookDemoForm extends Struct.ComponentSchema {
  collectionName: 'components_book_demo_book_demo_forms';
  info: {
    description: '';
    displayName: 'Book Demo Form';
  };
  attributes: {
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    logos: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtext: Schema.Attribute.Blocks;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BookDemoHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_book_demo_hero_blocks';
  info: {
    displayName: 'Hero Block';
  };
  attributes: {
    articletitle: Schema.Attribute.String;
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    selectarticle: Schema.Attribute.Relation<'oneToOne', 'api::blog.blog'>;
    selectpodcast: Schema.Attribute.Relation<
      'oneToOne',
      'api::podcast.podcast'
    >;
    selectyoutube: Schema.Attribute.Relation<
      'oneToOne',
      'api::youtube.youtube'
    >;
    title: Schema.Attribute.String;
  };
}

export interface CareersHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_careers_hero_blocks';
  info: {
    description: '';
    displayName: 'Hero Block';
  };
  attributes: {
    description: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    social_media: Schema.Attribute.Component<'careers.social-media', true>;
    title: Schema.Attribute.String;
  };
}

export interface CareersReadyToJoinOurCrew extends Struct.ComponentSchema {
  collectionName: 'components_careers_ready_to_join_our_crews';
  info: {
    displayName: 'Ready to Join Our Crew';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface CareersSocialMedia extends Struct.ComponentSchema {
  collectionName: 'components_careers_social_medias';
  info: {
    displayName: 'Social Media';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface CompanyContactUsForm extends Struct.ComponentSchema {
  collectionName: 'components_company_contact_us_forms';
  info: {
    displayName: 'Contact Us Form';
  };
  attributes: {
    background_desktop: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    background_mobile: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CompanyHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_company_hero_blocks';
  info: {
    description: '';
    displayName: 'Contact Us Hero Block';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    desktop_image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    left_item_text: Schema.Attribute.String & Schema.Attribute.Required;
    left_item_title: Schema.Attribute.String & Schema.Attribute.Required;
    mobile_image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    right_item_text: Schema.Attribute.String & Schema.Attribute.Required;
    right_item_title: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CompanyLeadershipSlide extends Struct.ComponentSchema {
  collectionName: 'components_company_leadership_slides';
  info: {
    description: '';
    displayName: 'Leadership Slide';
  };
  attributes: {
    full_name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 43;
        minLength: 3;
      }>;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    job_position: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Employee'>;
    linked_in_url: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface CompanyLeadershipSlider extends Struct.ComponentSchema {
  collectionName: 'components_company_leadership_sliders';
  info: {
    description: '';
    displayName: 'Leadership Slider';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    slides: Schema.Attribute.Component<'company.leadership-slide', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CompanyReferralForm extends Struct.ComponentSchema {
  collectionName: 'components_company_referral_forms';
  info: {
    description: '';
    displayName: 'Referral Form';
  };
  attributes: {
    background_desktop: Schema.Attribute.Media<'images'>;
    background_mobile: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Please fill in the following information'>;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Referral Form'>;
  };
}

export interface CompanyTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_company_text_blocks';
  info: {
    description: '';
    displayName: 'Text Block';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text_left: Schema.Attribute.String & Schema.Attribute.Required;
    text_right: Schema.Attribute.Component<'generic.text-description', false> &
      Schema.Attribute.Required;
  };
}

export interface CompanyTwoColumnTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_company_two_column_text_blocks';
  info: {
    displayName: 'Two Column Text Block';
  };
  attributes: {
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    left_column: Schema.Attribute.Component<'generic.text-description', true> &
      Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    right_column: Schema.Attribute.Component<'generic.text-description', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface ComparisonCard extends Struct.ComponentSchema {
  collectionName: 'components_comparison_cards';
  info: {
    description: '';
    displayName: 'Card';
  };
  attributes: {
    description: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    statistic: Schema.Attribute.String;
  };
}

export interface ComparisonComparisonCard extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_cards';
  info: {
    description: '';
    displayName: 'Comparison Card';
  };
  attributes: {
    Card: Schema.Attribute.Component<'comparison.card', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface ComparisonComparisonCompanyRatings
  extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_company_ratings';
  info: {
    description: '';
    displayName: 'Comparison Company Ratings';
  };
  attributes: {
    company_name: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    ratings: Schema.Attribute.Component<'comparison.comparison-rating', true>;
  };
}

export interface ComparisonComparisonCompanyRatingsRepeatable
  extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_company_ratings_repeatable_s';
  info: {
    displayName: 'Comparison Company Ratings (repeatable)';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    ratings: Schema.Attribute.Component<
      'comparison.comparison-company-ratings',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface ComparisonComparisonRating extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_ratings';
  info: {
    displayName: 'Comparison Rating';
  };
  attributes: {
    feature_name: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    rating_value: Schema.Attribute.Decimal;
  };
}

export interface ComparisonComparisonTable extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_tables';
  info: {
    description: '';
    displayName: 'Comparison Table';
  };
  attributes: {
    category_type: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    table_data: Schema.Attribute.Component<'comparison.table-data', true>;
  };
}

export interface ComparisonComparisonTableNew extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_table_new_s';
  info: {
    displayName: 'Comparison Table (New)';
  };
  attributes: {
    comparison_pages_new: Schema.Attribute.Relation<
      'oneToOne',
      'api::comparison-pages-new.comparison-pages-new'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface ComparisonComparisonTableRepeatable
  extends Struct.ComponentSchema {
  collectionName: 'components_comparison_comparison_table_repeatable_s';
  info: {
    displayName: 'Comparison Table(repeatable)';
  };
  attributes: {
    competitor_name: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Table: Schema.Attribute.Component<'comparison.comparison-table', true>;
    title: Schema.Attribute.String;
  };
}

export interface ComparisonCompetitorScoreNew extends Struct.ComponentSchema {
  collectionName: 'components_comparison_competitor_score_new_s';
  info: {
    displayName: 'Competitor Score (New)';
  };
  attributes: {
    g_2_categories_new: Schema.Attribute.Relation<
      'oneToOne',
      'api::g2-categories-new.g2-categories-new'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    score: Schema.Attribute.Decimal;
  };
}

export interface ComparisonTableData extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_data';
  info: {
    description: '';
    displayName: 'Table Data';
  };
  attributes: {
    competitor: Schema.Attribute.String;
    feature: Schema.Attribute.String;
    field_pulse: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    rich_description: Schema.Attribute.Blocks;
  };
}

export interface ComparisonTableDataNew extends Struct.ComponentSchema {
  collectionName: 'components_comparison_table_data_news';
  info: {
    description: '';
    displayName: 'Table';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    table_category: Schema.Attribute.String;
    table_data: Schema.Attribute.Component<'comparison.table-data', true>;
  };
}

export interface ComparisonTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_comparison_testimonials';
  info: {
    displayName: 'Testimonial';
  };
  attributes: {
    name: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    quote: Schema.Attribute.String;
    rating: Schema.Attribute.Decimal;
  };
}

export interface ComparisonTestimonialBlockComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_comparison_testimonial_block_components';
  info: {
    displayName: 'Testimonial Block Component';
  };
  attributes: {
    block: Schema.Attribute.Component<'comparison.testimonial', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface ComparisonTestimonialBlockComponentRepeatable
  extends Struct.ComponentSchema {
  collectionName: 'components_comparison_testimonial_block_component_repeatable_s';
  info: {
    displayName: 'Testimonial Block Component (repeatable)';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    testimonial: Schema.Attribute.Component<
      'comparison.testimonial-block-component',
      true
    >;
  };
}

export interface ContractorCalculatoHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_contractor_calculato_hero_blocks';
  info: {
    displayName: 'Hero Block';
  };
  attributes: {
    androidapp_url: Schema.Attribute.String;
    description: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    iosapp_url: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface ContractorCalculatoSectionCalculations
  extends Struct.ComponentSchema {
  collectionName: 'components_contractor_calculato_section_calculations';
  info: {
    displayName: 'Section Calculations';
  };
  attributes: {
    androidapp_url: Schema.Attribute.String;
    bullet_list: Schema.Attribute.Component<'global.single-title', true>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    iosapp_url: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    short_description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ContractorCalculatoSectionInvoicesAndPayment
  extends Struct.ComponentSchema {
  collectionName: 'components_contractor_calculato_section_invoices_and_payments';
  info: {
    displayName: 'Section Invoices and Payment';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface CtaCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_cta_cta_buttons';
  info: {
    displayName: 'CTA Button';
  };
  attributes: {
    end_icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
    start_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    url: Schema.Attribute.String;
  };
}

export interface CtaInLineLargeCta extends Struct.ComponentSchema {
  collectionName: 'components_cta_in_line_large_ctas';
  info: {
    displayName: 'In-Line Large CTA';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    button_url: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    explore_demo_url: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    is_explore_demo: Schema.Attribute.Boolean;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    section_header: Schema.Attribute.String;
    subtext: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface CustomerStorieCustomerStorieBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_customer_storie_customer_storie_blocks';
  info: {
    displayName: 'Customer Storie Block';
  };
  attributes: {
    block_data: Schema.Attribute.Component<
      'customer-storie.customer-stories-data',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface CustomerStorieCustomerStoriesData
  extends Struct.ComponentSchema {
  collectionName: 'components_customer_storie_customer_stories_data';
  info: {
    displayName: 'Customer Stories Data';
  };
  attributes: {
    data_1_title: Schema.Attribute.String;
    data_1_value: Schema.Attribute.String;
    data_2_title: Schema.Attribute.String;
    data_2_value: Schema.Attribute.String;
    data_3_title: Schema.Attribute.String;
    data_3_value: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    person_designation: Schema.Attribute.String;
    person_img: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    person_name: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tags: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface FaqContentCtaBlock extends Struct.ComponentSchema {
  collectionName: 'components_faq_content_cta_blocks';
  info: {
    description: '';
    displayName: 'Content CTA Block';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface FaqFaQs extends Struct.ComponentSchema {
  collectionName: 'components_faq_fa_qs';
  info: {
    displayName: 'FAQs';
  };
  attributes: {
    answer: Schema.Attribute.RichText;
    question: Schema.Attribute.Text;
  };
}

export interface FaqFaqBlockStructured extends Struct.ComponentSchema {
  collectionName: 'components_faq_faq_block_structureds';
  info: {
    displayName: 'FAQ Block V2';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    button_url: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    faqs: Schema.Attribute.Component<'faq.fa-qs', true>;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    overline: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    section_headline: Schema.Attribute.String;
    subtext: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface FaqFaqs extends Struct.ComponentSchema {
  collectionName: 'components_faq_faqs';
  info: {
    displayName: 'faqs';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface FaqHeroBlockWithoutImage extends Struct.ComponentSchema {
  collectionName: 'components_faq_hero_block_without_images';
  info: {
    displayName: 'Hero Block Without Image';
  };
  attributes: {
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface FaqSmallFaqBlock extends Struct.ComponentSchema {
  collectionName: 'components_faq_small_faq_blocks';
  info: {
    description: '';
    displayName: 'Small FAQ Block';
  };
  attributes: {
    faqs: Schema.Attribute.Component<'faq.faqs', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface FeatureCardCard extends Struct.ComponentSchema {
  collectionName: 'components_feature_card_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    featured_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface FeatureChallengeProgressBlock extends Struct.ComponentSchema {
  collectionName: 'components_feature_challenge_progress_blocks';
  info: {
    description: '';
    displayName: 'Challenge Progress Block';
  };
  attributes: {
    description: Schema.Attribute.Text;
    headline: Schema.Attribute.String;
    progress_bars: Schema.Attribute.Component<
      'global.challenge-progress',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface FeatureFeatureGroup extends Struct.ComponentSchema {
  collectionName: 'components_feature_feature_groups';
  info: {
    displayName: 'Feature Group';
  };
  attributes: {
    feature_group_label: Schema.Attribute.String;
    product_features: Schema.Attribute.Relation<
      'oneToMany',
      'api::feature.feature'
    >;
    selected_feature_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface FeatureFeatureTypes extends Struct.ComponentSchema {
  collectionName: 'components_feature_feature_types';
  info: {
    displayName: 'feature_types';
  };
  attributes: {
    feature_type_category: Schema.Attribute.String;
    features_with_pages: Schema.Attribute.Relation<
      'oneToMany',
      'api::feature.feature'
    >;
    features_without_pages: Schema.Attribute.Component<
      'feature.features-without-pages',
      true
    >;
  };
}

export interface FeatureFeaturesWithoutPages extends Struct.ComponentSchema {
  collectionName: 'components_feature_features_without_pages';
  info: {
    displayName: 'features_without_pages';
  };
  attributes: {
    CTA_button: Schema.Attribute.String;
    feature_icon_navy: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    feature_icon_white: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    feature_name: Schema.Attribute.String;
    feature_screenshot: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface FeatureInfoHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_feature_info_hero_blocks';
  info: {
    description: '';
    displayName: 'Info Hero Block';
  };
  attributes: {
    boxdata: Schema.Attribute.Component<'global.icon-box', true>;
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface FeatureSelectFeatures extends Struct.ComponentSchema {
  collectionName: 'components_feature_select_features';
  info: {
    displayName: 'Select_Features';
  };
  attributes: {
    cta_text: Schema.Attribute.String;
    cta_url: Schema.Attribute.String;
    select_features_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface FeatureSimpleFeatureTabs extends Struct.ComponentSchema {
  collectionName: 'components_feature_simple_feature_tabs';
  info: {
    description: '';
    displayName: 'simple_feature_tabs';
  };
  attributes: {
    feature_types: Schema.Attribute.Component<'feature.feature-types', true>;
    H2_small_header: Schema.Attribute.String;
    H3_large_header: Schema.Attribute.String;
    p_subtext: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
  };
}

export interface FeatureSmallFaqBlock extends Struct.ComponentSchema {
  collectionName: 'components_feature_small_faq_blocks';
  info: {
    description: '';
    displayName: 'Small FAQ Block';
  };
  attributes: {
    faqs: Schema.Attribute.Component<'generic.text-description', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GenericBadges extends Struct.ComponentSchema {
  collectionName: 'components_generic_badges';
  info: {
    description: '';
    displayName: 'Badges';
  };
  attributes: {
    bages: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    position: Schema.Attribute.Enumeration<['left', 'right']>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    rating: Schema.Attribute.Decimal;
    rating_logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    review_count: Schema.Attribute.Integer;
  };
}

export interface GenericCustomerStorySlide extends Struct.ComponentSchema {
  collectionName: 'components_generic_customer_story_slides';
  info: {
    description: '';
    displayName: 'Customer Story Slide';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    description_left: Schema.Attribute.Text & Schema.Attribute.Required;
    description_right: Schema.Attribute.Text & Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    number_left: Schema.Attribute.String & Schema.Attribute.Required;
    number_right: Schema.Attribute.String & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GenericImageBlock extends Struct.ComponentSchema {
  collectionName: 'components_generic_image_blocks';
  info: {
    description: '';
    displayName: 'Image Block';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GenericImageTextDescriptionUrl extends Struct.ComponentSchema {
  collectionName: 'components_generic_image_text_description_urls';
  info: {
    description: '';
    displayName: 'Image + Text + Description + Url';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.Text;
    url: Schema.Attribute.String;
  };
}

export interface GenericImageTextUrl extends Struct.ComponentSchema {
  collectionName: 'components_generic_image_text_urls';
  info: {
    displayName: 'Image + Text + Url';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.Text;
    url: Schema.Attribute.String;
  };
}

export interface GenericProductCoreFeature extends Struct.ComponentSchema {
  collectionName: 'components_generic_product_core_features';
  info: {
    description: '';
    displayName: 'Product Core Feature';
  };
  attributes: {
    cover_desktop: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    cover_mobile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text;
  };
}

export interface GenericProductFeatureAccordion extends Struct.ComponentSchema {
  collectionName: 'components_generic_product_feature_accordions';
  info: {
    description: '';
    displayName: 'Product Feature Accordion';
  };
  attributes: {
    content: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    parent: Schema.Attribute.String & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GenericRichtext extends Struct.ComponentSchema {
  collectionName: 'components_generic_rich_texts';
  info: {
    description: '';
    displayName: 'rich text';
  };
  attributes: {
    bullet: Schema.Attribute.Blocks;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GenericText extends Struct.ComponentSchema {
  collectionName: 'components_generic_texts';
  info: {
    displayName: 'text';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GenericTextAndImageContentBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_generic_text_and_image_content_blocks';
  info: {
    displayName: 'Text and Image Content Block';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GenericTextDescription extends Struct.ComponentSchema {
  collectionName: 'components_generic_text_descriptions';
  info: {
    description: '';
    displayName: 'Text + Description';
  };
  attributes: {
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GenericTextUrlDescription extends Struct.ComponentSchema {
  collectionName: 'components_generic_text_url_descriptions';
  info: {
    description: '';
    displayName: 'Text + Content + Url';
  };
  attributes: {
    content: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.Text;
    url: Schema.Attribute.String;
  };
}

export interface Global2ColumnContent extends Struct.ComponentSchema {
  collectionName: 'components_global_2_column_contents';
  info: {
    displayName: '2 Column Content';
    icon: 'dashboard';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    column_button_text: Schema.Attribute.String;
    column_button_text2: Schema.Attribute.String;
    column_button_url: Schema.Attribute.String;
    column_button_url2: Schema.Attribute.String;
    column_header: Schema.Attribute.String;
    column_header2: Schema.Attribute.String;
    column_heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    column_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    column_media2: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    column_subtext: Schema.Attribute.String;
    column_subtext2: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    section_header: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalButton extends Struct.ComponentSchema {
  collectionName: 'components_global_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    name: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String;
  };
}

export interface GlobalChallengeProgress extends Struct.ComponentSchema {
  collectionName: 'components_global_challenge_progresses';
  info: {
    displayName: 'Challenge Progress';
  };
  attributes: {
    percent_number: Schema.Attribute.Integer;
    percent_number_title: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GlobalCtaGraphic extends Struct.ComponentSchema {
  collectionName: 'components_global_cta_graphics';
  info: {
    description: '';
    displayName: 'CTAGraphic';
  };
  attributes: {
    btn_left_text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Book My Demo'>;
    btn_left_url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'#'>;
    btn_right_text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Explore the Software'>;
    btn_right_url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'#'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'See how FieldPulse can take your business further.'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'How much will you grow?'>;
  };
}

export interface GlobalCtaGraphicWithImage extends Struct.ComponentSchema {
  collectionName: 'components_global_cta_graphic_with_images';
  info: {
    displayName: 'CTAGraphic With Image';
  };
  attributes: {
    btn_text: Schema.Attribute.String;
    btn_url: Schema.Attribute.String;
    description: Schema.Attribute.String;
    desktop_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    mobile_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalCustomerLogoCarousel extends Struct.ComponentSchema {
  collectionName: 'components_global_customer_logo_carousels';
  info: {
    displayName: 'Customer Logo Carousel';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    customer_companies: Schema.Attribute.Relation<
      'oneToMany',
      'api::customer-company.customer-company'
    >;
    desktop_padding_top_bottom: Schema.Attribute.String;
    g2_rating: Schema.Attribute.Component<'ratings.g2-rating', false>;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalCustomerStorySlider extends Struct.ComponentSchema {
  collectionName: 'components_global_customer_story_sliders';
  info: {
    description: '';
    displayName: 'Customer Story Slider';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    slides: Schema.Attribute.Component<'generic.customer-story-slide', true>;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalCustomerVideoCarousel extends Struct.ComponentSchema {
  collectionName: 'components_global_customer_video_carousels';
  info: {
    displayName: 'Customer Video Carousel V2';
    icon: 'dashboard';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    button_url: Schema.Attribute.String;
    customers: Schema.Attribute.Relation<'oneToMany', 'api::customer.customer'>;
    desktop_padding_top_bottom: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    overline: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    section_headline: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalCustomersShowCase extends Struct.ComponentSchema {
  collectionName: 'components_global_customers_show_cases';
  info: {
    description: '';
    displayName: 'Customer Video Carousel';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    big_header: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    button_url: Schema.Attribute.String;
    customers: Schema.Attribute.Relation<'oneToMany', 'api::customer.customer'>;
    desktop_padding_top_bottom: Schema.Attribute.String;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    small_header: Schema.Attribute.String;
    subtext: Schema.Attribute.Blocks;
  };
}

export interface GlobalDemoFormPage extends Struct.ComponentSchema {
  collectionName: 'components_global_demo_form_pages';
  info: {
    description: '';
    displayName: 'Demo Form Page';
  };
  attributes: {
    CTA_button: Schema.Attribute.Component<'global.button', false>;
    form_description: Schema.Attribute.Text;
    form_title: Schema.Attribute.String;
  };
}

export interface GlobalEmbed4VideosV2 extends Struct.ComponentSchema {
  collectionName: 'components_global_embed_4_videos_v2s';
  info: {
    displayName: 'Embed 4 Videos V2';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    Body_text: Schema.Attribute.String;
    CTA_button: Schema.Attribute.Component<'global.button', false>;
    Default_video: Schema.Attribute.Relation<
      'oneToOne',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
    desktop_padding_top_bottom: Schema.Attribute.String;
    H2_small_header: Schema.Attribute.String;
    H3_large_header: Schema.Attribute.String;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    supporting_videos_pick_3s: Schema.Attribute.Relation<
      'oneToMany',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalEmbeddedVideo extends Struct.ComponentSchema {
  collectionName: 'components_global_embedded_videos';
  info: {
    description: '';
    displayName: 'Embedded Video';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    oembed: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<'plugin::oembed.oembed'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    storylane_embedded_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
    video: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface GlobalEmbeds4Videos extends Struct.ComponentSchema {
  collectionName: 'components_global_embeds_4_videos';
  info: {
    description: '';
    displayName: 'Embeds_4_Videos';
  };
  attributes: {
    Body_text: Schema.Attribute.Text;
    CTA_button: Schema.Attribute.Component<'global.button', false>;
    Default_video: Schema.Attribute.Relation<
      'oneToOne',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
    H2_small_header: Schema.Attribute.String;
    H3_large_header: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    supporting_videos_pick_3s: Schema.Attribute.Relation<
      'oneToMany',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
  };
}

export interface GlobalFeatureTabsUiImages extends Struct.ComponentSchema {
  collectionName: 'components_global_feature_tabs_ui_images';
  info: {
    displayName: 'Feature Tabs UI Images';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    feature_group: Schema.Attribute.Component<'feature.feature-group', true>;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    overline: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    section_header: Schema.Attribute.String;
    sub_text: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalGatedTool extends Struct.ComponentSchema {
  collectionName: 'components_global_gated_tools';
  info: {
    description: '';
    displayName: 'Gated Tool';
  };
  attributes: {
    Demo_Form_Page: Schema.Attribute.Component<'global.demo-form-page', false>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    Inputs: Schema.Attribute.Component<'global.inputs', false>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Results_CTA: Schema.Attribute.Component<'global.results-cta', false>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalGlobalCtaGraphic extends Struct.ComponentSchema {
  collectionName: 'components_global_global_cta_graphics';
  info: {
    description: '';
    displayName: 'Global CTA';
  };
  attributes: {
    cta_graphic: Schema.Attribute.Relation<
      'oneToOne',
      'api::cta-graphic.cta-graphic'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GlobalGlobalCustomerStorySlider
  extends Struct.ComponentSchema {
  collectionName: 'components_global_global_customer_story_sliders';
  info: {
    description: '';
    displayName: 'Global Customer Story Slider';
  };
  attributes: {
    customer_story_slider: Schema.Attribute.Relation<
      'oneToOne',
      'api::customer-story-slider.customer-story-slider'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GlobalHeadlineText extends Struct.ComponentSchema {
  collectionName: 'components_global_headline_texts';
  info: {
    displayName: 'Headline - Text';
  };
  attributes: {
    font_size: Schema.Attribute.Integer;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    text: Schema.Attribute.String;
    text_color: Schema.Attribute.String;
    underline: Schema.Attribute.Boolean;
  };
}

export interface GlobalHeroBlockImage extends Struct.ComponentSchema {
  collectionName: 'components_global_hero_block_images';
  info: {
    displayName: 'Hero Block Image';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface GlobalHeroBlockLarge extends Struct.ComponentSchema {
  collectionName: 'components_global_hero_block_larges';
  info: {
    description: '';
    displayName: 'Hero Block Large';
  };
  attributes: {
    carousel_slides: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    cover_desktop: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cover_mobile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    left_btn_text: Schema.Attribute.String;
    left_btn_url: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    rating: Schema.Attribute.String;
    right_btn_text: Schema.Attribute.String;
    right_btn_url: Schema.Attribute.String;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalHeroBlockMedium extends Struct.ComponentSchema {
  collectionName: 'components_global_hero_block_mediums';
  info: {
    description: '';
    displayName: 'Hero Block Medium';
  };
  attributes: {
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    cover_desktop: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    cover_mobile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    g2_rating: Schema.Attribute.Component<'ratings.g2-rating', false>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title_big: Schema.Attribute.Text & Schema.Attribute.Required;
    title_small: Schema.Attribute.String;
  };
}

export interface GlobalHeroBlockMediumBulletPoint
  extends Struct.ComponentSchema {
  collectionName: 'components_global_hero_block_medium_bullet_points';
  info: {
    description: '';
    displayName: 'Hero Block Medium Bullet Point';
  };
  attributes: {
    btn_text: Schema.Attribute.String;
    btn_url: Schema.Attribute.String;
    bullet_point: Schema.Attribute.Component<'generic.text', true>;
    cover_desktop: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cover_mobile: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title_big: Schema.Attribute.Text;
    title_small: Schema.Attribute.String;
  };
}

export interface GlobalHomeCenteredHeroBullets extends Struct.ComponentSchema {
  collectionName: 'components_global_home_centered_hero_bullets';
  info: {
    description: '';
    displayName: 'Home Centered Hero Bullets';
  };
  attributes: {
    bullets_text: Schema.Attribute.Blocks;
    H1_Title: Schema.Attribute.String;
    media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    pre_button_text: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    subtext: Schema.Attribute.Text;
    text: Schema.Attribute.Text;
  };
}

export interface GlobalHomepageHeroCentered extends Struct.ComponentSchema {
  collectionName: 'components_global_homepage_hero_centereds';
  info: {
    displayName: 'Homepage Hero Centered';
    icon: 'dashboard';
  };
  attributes: {
    button_left_text: Schema.Attribute.String;
    button_left_url: Schema.Attribute.String;
    button_right_text: Schema.Attribute.String;
    button_right_url: Schema.Attribute.String;
    H1_Select: Schema.Attribute.Boolean;
    heading_max_width: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    Large_Title: Schema.Attribute.String;
    Media_Carousel: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    mobile_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    Overline: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    Subtitle: Schema.Attribute.String;
    subtitle_max_width: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalIconBox extends Struct.ComponentSchema {
  collectionName: 'components_global_icon_boxes';
  info: {
    displayName: 'Icon Box';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalInLineCta extends Struct.ComponentSchema {
  collectionName: 'components_global_in_line_ctas';
  info: {
    displayName: 'In-Line CTA';
    icon: 'dashboard';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    button_text2: Schema.Attribute.String;
    button_url: Schema.Attribute.String;
    button_url2: Schema.Attribute.String;
    cta_headline: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    media: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    subtext: Schema.Attribute.String;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalInputs extends Struct.ComponentSchema {
  collectionName: 'components_global_inputs';
  info: {
    displayName: 'Inputs';
  };
  attributes: {
    CTA_button: Schema.Attribute.Component<'global.button', false>;
    form_description: Schema.Attribute.Text;
    form_title: Schema.Attribute.String;
  };
}

export interface GlobalIntegrations extends Struct.ComponentSchema {
  collectionName: 'components_global_integrations';
  info: {
    displayName: 'Integrations';
  };
  attributes: {
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalLargeTestimonialImageLeftBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_global_large_testimonial_image_left_blocks';
  info: {
    description: '';
    displayName: 'Large Testimonial - Image Left';
  };
  attributes: {
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    rating: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GlobalLargeTestimonialImageRight
  extends Struct.ComponentSchema {
  collectionName: 'components_global_large_testimonial_image_rights';
  info: {
    description: '';
    displayName: 'Large Testimonial - Image Right';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image_right: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    long_quote: Schema.Attribute.Text & Schema.Attribute.Required;
    name: Schema.Attribute.String;
    points: Schema.Attribute.Component<'generic.text', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    role: Schema.Attribute.String;
  };
}

export interface GlobalLogosCarousel extends Struct.ComponentSchema {
  collectionName: 'components_global_logos_carousels';
  info: {
    description: '';
    displayName: 'Logos Carousel';
  };
  attributes: {
    logos: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalNumbers extends Struct.ComponentSchema {
  collectionName: 'components_global_numbers';
  info: {
    displayName: 'Numbers';
  };
  attributes: {
    description_1: Schema.Attribute.String & Schema.Attribute.Required;
    description_2: Schema.Attribute.String & Schema.Attribute.Required;
    description_3: Schema.Attribute.String & Schema.Attribute.Required;
    description_4: Schema.Attribute.String & Schema.Attribute.Required;
    number_1: Schema.Attribute.String & Schema.Attribute.Required;
    number_2: Schema.Attribute.String & Schema.Attribute.Required;
    number_3: Schema.Attribute.String & Schema.Attribute.Required;
    number_4: Schema.Attribute.String & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalPerformanceMetricsBlock extends Struct.ComponentSchema {
  collectionName: 'components_global_performance_metrics_blocks';
  info: {
    displayName: 'Performance Metrics Block';
  };
  attributes: {
    description: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

export interface GlobalProductCoreFeatures extends Struct.ComponentSchema {
  collectionName: 'components_global_product_core_features';
  info: {
    description: '';
    displayName: 'Product Core Features';
  };
  attributes: {
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    product_all_features_1: Schema.Attribute.Text;
    product_all_features_2: Schema.Attribute.Text;
    product_all_features_3: Schema.Attribute.Text;
    product_features_1: Schema.Attribute.Relation<
      'oneToMany',
      'api::product-feature.product-feature'
    >;
    product_features_2: Schema.Attribute.Relation<
      'oneToMany',
      'api::product-feature.product-feature'
    >;
    product_features_3: Schema.Attribute.Relation<
      'oneToMany',
      'api::product-feature.product-feature'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tab_id_1: Schema.Attribute.String & Schema.Attribute.Required;
    tab_id_2: Schema.Attribute.String & Schema.Attribute.Required;
    tab_id_3: Schema.Attribute.String & Schema.Attribute.Required;
    tab_text_1: Schema.Attribute.String & Schema.Attribute.Required;
    tab_text_2: Schema.Attribute.String & Schema.Attribute.Required;
    tab_text_3: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalProductFeature extends Struct.ComponentSchema {
  collectionName: 'components_global_product_features';
  info: {
    description: '';
    displayName: 'Product Feature';
  };
  attributes: {
    accordions: Schema.Attribute.Component<
      'generic.product-feature-accordion',
      true
    >;
    left_btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    left_btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    right_btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    right_btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalProductFeatureBlock extends Struct.ComponentSchema {
  collectionName: 'components_global_product_feature_blocks';
  info: {
    description: '';
    displayName: 'Product Feature Block';
  };
  attributes: {
    block_data: Schema.Attribute.Component<
      'global.product-feature-block-content',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GlobalProductFeatureBlockContent
  extends Struct.ComponentSchema {
  collectionName: 'components_global_product_feature_block_contents';
  info: {
    description: '';
    displayName: 'Product Feature Block Content';
  };
  attributes: {
    bullet_point: Schema.Attribute.Component<'generic.richtext', true>;
    button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    new_description: Schema.Attribute.Blocks;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    storylane_embedded_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
    title: Schema.Attribute.String;
    title_h2: Schema.Attribute.RichText;
  };
}

export interface GlobalProductSummaryBlock extends Struct.ComponentSchema {
  collectionName: 'components_global_product_summary_blocks';
  info: {
    description: '';
    displayName: 'Product Summary';
  };
  attributes: {
    bottom_left_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    bottom_left_image_description: Schema.Attribute.Text &
      Schema.Attribute.Required;
    bottom_left_image_title: Schema.Attribute.Text & Schema.Attribute.Required;
    bottom_right_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    bottom_right_image_description: Schema.Attribute.Text &
      Schema.Attribute.Required;
    bottom_right_image_title: Schema.Attribute.Text & Schema.Attribute.Required;
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tab1_description: Schema.Attribute.String & Schema.Attribute.Required;
    tab1_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    tab1_title: Schema.Attribute.String & Schema.Attribute.Required;
    tab2_description: Schema.Attribute.Text & Schema.Attribute.Required;
    tab2_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    tab2_title: Schema.Attribute.Text & Schema.Attribute.Required;
    tab3_description: Schema.Attribute.Text & Schema.Attribute.Required;
    tab3_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    tab3_title: Schema.Attribute.Text & Schema.Attribute.Required;
    tab4_description: Schema.Attribute.Text;
    tab4_image: Schema.Attribute.Media<'images'>;
    tab4_title: Schema.Attribute.String;
    tab4_url: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface GlobalResourcesBentoComponent extends Struct.ComponentSchema {
  collectionName: 'components_global_resources_bento_components';
  info: {
    description: '';
    displayName: 'Resources_Bento_component';
  };
  attributes: {
    CTA_Button: Schema.Attribute.String;
    H2_small_header: Schema.Attribute.String;
    H3_large_header: Schema.Attribute.String;
    Horizontal: Schema.Attribute.Relation<
      'oneToOne',
      'api::resources-bento.resources-bento'
    >;
    p_subtext: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean;
    rectangles: Schema.Attribute.Relation<
      'oneToMany',
      'api::resources-bento.resources-bento'
    >;
    section_headline: Schema.Attribute.String;
    section_subtext: Schema.Attribute.String;
    squares: Schema.Attribute.Relation<
      'oneToMany',
      'api::resources-bento.resources-bento'
    >;
    Vertical: Schema.Attribute.Relation<
      'oneToOne',
      'api::resources-bento.resources-bento'
    >;
  };
}

export interface GlobalResourcesBentoComponentV2
  extends Struct.ComponentSchema {
  collectionName: 'components_global_resources_bento_component_v2s';
  info: {
    displayName: 'Resources Bento Component V2';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    Horizontal: Schema.Attribute.Relation<
      'oneToOne',
      'api::resources-bento.resources-bento'
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    rectangles: Schema.Attribute.Relation<
      'oneToMany',
      'api::resources-bento.resources-bento'
    >;
    section_headline: Schema.Attribute.String;
    section_subtext: Schema.Attribute.String;
    Vertical: Schema.Attribute.Relation<
      'oneToOne',
      'api::resources-bento.resources-bento'
    >;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalResponsiveHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_global_responsive_hero_blocks';
  info: {
    description: '';
    displayName: 'Responsive Hero Block';
  };
  attributes: {
    button1_text: Schema.Attribute.String;
    button1_url: Schema.Attribute.String;
    button2_text: Schema.Attribute.String;
    button2_url: Schema.Attribute.String;
    headline: Schema.Attribute.String;
    image_block: Schema.Attribute.Media<'images', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    static_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    subhead: Schema.Attribute.String;
  };
}

export interface GlobalResultsCta extends Struct.ComponentSchema {
  collectionName: 'components_global_results_ctas';
  info: {
    description: '';
    displayName: 'Results + CTA';
  };
  attributes: {
    box_description: Schema.Attribute.Text;
    box_title: Schema.Attribute.String;
    CTA_button: Schema.Attribute.Component<'global.button', false>;
  };
}

export interface GlobalSingleTitle extends Struct.ComponentSchema {
  collectionName: 'components_global_single_titles';
  info: {
    description: '';
    displayName: 'Single Title';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalSocialProofComponent extends Struct.ComponentSchema {
  collectionName: 'components_global_social_proof_components';
  info: {
    description: '';
    displayName: 'Social Proof Component';
  };
  attributes: {
    bages: Schema.Attribute.Component<'generic.badges', true>;
    headline: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GlobalTab extends Struct.ComponentSchema {
  collectionName: 'components_global_tabs';
  info: {
    displayName: 'tab';
  };
  attributes: {
    published: Schema.Attribute.Boolean;
    tab_description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface GlobalThreeCtaBlocks extends Struct.ComponentSchema {
  collectionName: 'components_global_three_cta_blocks';
  info: {
    description: '';
    displayName: 'Three CTA Blocks';
  };
  attributes: {
    btn_text: Schema.Attribute.String & Schema.Attribute.Required;
    btn_url: Schema.Attribute.String & Schema.Attribute.Required;
    cta_description_1: Schema.Attribute.Text & Schema.Attribute.Required;
    cta_description_2: Schema.Attribute.Text & Schema.Attribute.Required;
    cta_description_3: Schema.Attribute.Text & Schema.Attribute.Required;
    cta_image_1: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    cta_image_2: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    cta_image_3: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
    cta_title_1: Schema.Attribute.Text & Schema.Attribute.Required;
    cta_title_2: Schema.Attribute.Text & Schema.Attribute.Required;
    cta_title_3: Schema.Attribute.Text & Schema.Attribute.Required;
    cta_url_1: Schema.Attribute.String & Schema.Attribute.Required;
    cta_url_2: Schema.Attribute.String & Schema.Attribute.Required;
    cta_url_3: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface GlobalTitleDescriptionImage extends Struct.ComponentSchema {
  collectionName: 'components_global_title_description_images';
  info: {
    displayName: 'Title + Description + Image';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalTitleImage extends Struct.ComponentSchema {
  collectionName: 'components_global_description_images';
  info: {
    displayName: 'Callout Text + Icon';
  };
  attributes: {
    callout_text: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface GlobalTrustedByLogosWithHoverQuoteCard
  extends Struct.ComponentSchema {
  collectionName: 'components_global_trusted_by_logos_with_hover_quote_cards';
  info: {
    description: '';
    displayName: 'Trusted By Logos with Hover Quote Card';
  };
  attributes: {
    customers: Schema.Attribute.Relation<'oneToMany', 'api::customer.customer'>;
    published: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface GlobalValuePropositionWhite extends Struct.ComponentSchema {
  collectionName: 'components_global_value_proposition_whites';
  info: {
    displayName: 'Value Proposition White';
  };
  attributes: {
    icon_1: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    icon_2: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    icon_3: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Text;
    value_description_1: Schema.Attribute.Text & Schema.Attribute.Required;
    value_description_2: Schema.Attribute.Text & Schema.Attribute.Required;
    value_description_3: Schema.Attribute.Text & Schema.Attribute.Required;
    value_title_1: Schema.Attribute.String & Schema.Attribute.Required;
    value_title_2: Schema.Attribute.String & Schema.Attribute.Required;
    value_title_3: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GlobalValuesBlock extends Struct.ComponentSchema {
  collectionName: 'components_global_values_blocks';
  info: {
    description: '';
    displayName: 'Values Block';
  };
  attributes: {
    published: Schema.Attribute.Boolean;
    section_headline: Schema.Attribute.String;
    section_subtext: Schema.Attribute.String;
    Values_Block: Schema.Attribute.Component<'global.values-block-data', true>;
  };
}

export interface GlobalValuesBlockData extends Struct.ComponentSchema {
  collectionName: 'components_global_values_block_data';
  info: {
    displayName: 'Values block data';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', true>;
    H2_Small_Header: Schema.Attribute.String;
    H3_Large_Header: Schema.Attribute.Text;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mixed_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    P_body: Schema.Attribute.Blocks;
  };
}

export interface GlobalValuesBlockV2 extends Struct.ComponentSchema {
  collectionName: 'components_global_values_block_v2s';
  info: {
    displayName: 'Values Block V2';
  };
  attributes: {
    background_color: Schema.Attribute.String;
    desktop_padding_top_bottom: Schema.Attribute.String;
    heading_tag: Schema.Attribute.Enumeration<
      ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
    >;
    mobile_padding_top_bottom: Schema.Attribute.String;
    published: Schema.Attribute.Boolean;
    section_headline: Schema.Attribute.String;
    section_subtext: Schema.Attribute.String;
    Values_Block: Schema.Attribute.Component<'global.values-block-data', true>;
    visibility: Schema.Attribute.Enumeration<['preview', 'prod']>;
  };
}

export interface GlobalVideoTestimonialBlock extends Struct.ComponentSchema {
  collectionName: 'components_global_video_testimonial_blocks';
  info: {
    description: '';
    displayName: 'Video_Testimonial_block';
  };
  attributes: {
    media: Schema.Attribute.Media<'videos' | 'images'>;
  };
}

export interface LayoutMargin extends Struct.ComponentSchema {
  collectionName: 'components_layout_margins';
  info: {
    displayName: 'margin';
  };
  attributes: {
    desktop: Schema.Attribute.Integer;
    mobile: Schema.Attribute.Integer;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface MenuFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_menu_feature_items';
  info: {
    displayName: 'Feature Item';
  };
  attributes: {
    alignment: Schema.Attribute.Enumeration<['Left', 'Right']>;
    featured_card: Schema.Attribute.Component<'feature-card.card', true>;
  };
}

export interface MenuLinks extends Struct.ComponentSchema {
  collectionName: 'components_menu_links';
  info: {
    displayName: 'Links';
  };
  attributes: {
    dark_icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    description: Schema.Attribute.String;
    is_new: Schema.Attribute.Boolean;
    label: Schema.Attribute.String;
    light_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    url: Schema.Attribute.String;
  };
}

export interface MenuMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_menu_menu_items';
  info: {
    displayName: 'Menu Item';
  };
  attributes: {
    links: Schema.Attribute.Component<'menu.links', true>;
    title: Schema.Attribute.String;
  };
}

export interface MenuNavItems extends Struct.ComponentSchema {
  collectionName: 'components_menu_nav_items_s';
  info: {
    displayName: 'Nav Items ';
  };
  attributes: {
    bottom_text: Schema.Attribute.Blocks;
    cta_left: Schema.Attribute.Component<'cta.cta-button', true>;
    cta_right: Schema.Attribute.Component<'cta.cta-button', false>;
    feature_item: Schema.Attribute.Component<'menu.feature-item', false>;
    social_links: Schema.Attribute.Component<'social.social-links', true>;
    sub_menu: Schema.Attribute.Component<'menu.sub-menu', true>;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface MenuSubMenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_sub_menus';
  info: {
    displayName: 'Sub Menu';
  };
  attributes: {
    is_grid: Schema.Attribute.Boolean;
    menu_items: Schema.Attribute.Component<'menu.menu-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface MenuSubMenuItems extends Struct.ComponentSchema {
  collectionName: 'components_menu_sub_menu_items';
  info: {
    displayName: 'Sub Menu Items';
  };
  attributes: {
    is_grid: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface MobileAppMobileAppHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_mobile_app_mobile_app_hero_blocks';
  info: {
    displayName: 'Mobile App Hero Block';
  };
  attributes: {
    applestoreurl: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    googlestoreurl: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface MobileAppMobileProductFeature extends Struct.ComponentSchema {
  collectionName: 'components_mobile_app_mobile_product_features';
  info: {
    displayName: 'Mobile Product Feature';
  };
  attributes: {
    product_data: Schema.Attribute.Component<
      'mobile-app.mobile-product-feature-data',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface MobileAppMobileProductFeatureData
  extends Struct.ComponentSchema {
  collectionName: 'components_mobile_app_mobile_product_feature_data';
  info: {
    displayName: 'Mobile Product Feature Data';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface PartnersFeatureBlockData extends Struct.ComponentSchema {
  collectionName: 'components_partners_feature_block_data';
  info: {
    description: '';
    displayName: 'Feature Block Data';
  };
  attributes: {
    block_data: Schema.Attribute.Component<
      'partners.product-feature-block-with-logo-data',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface PartnersHeroBlockPartners extends Struct.ComponentSchema {
  collectionName: 'components_partners_hero_block_partners';
  info: {
    description: '';
    displayName: 'Hero Block Partners';
  };
  attributes: {
    description: Schema.Attribute.Text;
    desktop_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    mobile_img: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface PartnersJoinPartnerProgram extends Struct.ComponentSchema {
  collectionName: 'components_partners_join_partner_programs';
  info: {
    displayName: 'Join Partner Program';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface PartnersLogoLink extends Struct.ComponentSchema {
  collectionName: 'components_partners_logo_link';
  info: {
    description: '';
    displayName: 'Logo Link';
  };
  attributes: {
    link: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface PartnersProductFeatureBlockWithLogoData
  extends Struct.ComponentSchema {
  collectionName: 'components_partners_product_feature_block_with_logo_data';
  info: {
    description: '';
    displayName: 'Product Feature Block With Logo Data';
  };
  attributes: {
    buttonlink: Schema.Attribute.String;
    buttonname: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    logos: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    logos_with_links: Schema.Attribute.Component<'partners.logo-link', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface PartnersTabBlock extends Struct.ComponentSchema {
  collectionName: 'components_partners_tab_blocks';
  info: {
    description: '';
    displayName: 'Tab Block';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tab_data: Schema.Attribute.Component<'partners.tab-data', true>;
    title: Schema.Attribute.String;
  };
}

export interface PartnersTabData extends Struct.ComponentSchema {
  collectionName: 'components_partners_tab_data';
  info: {
    displayName: 'Tab Data';
  };
  attributes: {
    description: Schema.Attribute.Text;
    logos: Schema.Attribute.Component<'partners.logo-link', true>;
    main_logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    multi_logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tab_title: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface PartnersValuePropositionBlock extends Struct.ComponentSchema {
  collectionName: 'components_partners_value_proposition_blocks';
  info: {
    displayName: 'Value Proposition Block';
  };
  attributes: {
    block_data: Schema.Attribute.Component<'global.icon-box', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface PodcastsHostedBy extends Struct.ComponentSchema {
  collectionName: 'components_podcasts_hosted_bies';
  info: {
    displayName: 'Hosted by';
  };
  attributes: {
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface PodcastsSelectAllPodcast extends Struct.ComponentSchema {
  collectionName: 'components_podcasts_select_all_podcasts';
  info: {
    displayName: 'Select All Podcast';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_all_podcasts: Schema.Attribute.Relation<
      'oneToMany',
      'api::podcast.podcast'
    >;
    title: Schema.Attribute.String;
  };
}

export interface PodcastsSelectLatestSinglePodcast
  extends Struct.ComponentSchema {
  collectionName: 'components_podcasts_select_latest_single_podcasts';
  info: {
    displayName: 'Select Latest Single Podcast';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_latest_podcast: Schema.Attribute.Relation<
      'oneToOne',
      'api::podcast.podcast'
    >;
    title: Schema.Attribute.String;
  };
}

export interface PricingPricingData extends Struct.ComponentSchema {
  collectionName: 'components_pricing_pricing_data';
  info: {
    description: '';
    displayName: 'pricing_data';
  };
  attributes: {
    CTA_button: Schema.Attribute.Component<'global.button', false>;
    description: Schema.Attribute.Text;
    pricing_points: Schema.Attribute.Component<'pricing.pricing-points', true>;
    published: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface PricingPricingPackage extends Struct.ComponentSchema {
  collectionName: 'components_pricing_pricing_packages';
  info: {
    description: '';
    displayName: 'pricing_package';
  };
  attributes: {
    description: Schema.Attribute.Text;
    pricing_data: Schema.Attribute.Component<'pricing.pricing-data', true>;
    published: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface PricingPricingPoints extends Struct.ComponentSchema {
  collectionName: 'components_pricing_pricing_points';
  info: {
    description: '';
    displayName: 'pricing_points';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    published: Schema.Attribute.Boolean;
    text: Schema.Attribute.String;
  };
}

export interface PricingSuperchargeYourExperience
  extends Struct.ComponentSchema {
  collectionName: 'components_pricing_supercharge_your_experiences';
  info: {
    description: '';
    displayName: 'Pricing Showcase Block';
  };
  attributes: {
    btn_text: Schema.Attribute.String;
    btn_url: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tab: Schema.Attribute.Component<'pricing.tab', true>;
    title: Schema.Attribute.String;
  };
}

export interface PricingTab extends Struct.ComponentSchema {
  collectionName: 'components_pricing_tabs';
  info: {
    displayName: 'Tab';
  };
  attributes: {
    description: Schema.Attribute.Text;
    desktop_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    mobile_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    points: Schema.Attribute.Component<'generic.text', true>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    tab_title: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface RatingsG2Rating extends Struct.ComponentSchema {
  collectionName: 'components_ratings_g2_ratings';
  info: {
    displayName: 'G2 Rating';
  };
  attributes: {
    g2_logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    number_of_reviews: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    rating: Schema.Attribute.String;
  };
}

export interface ResourcesHeroResources extends Struct.ComponentSchema {
  collectionName: 'components_resources_hero_resources';
  info: {
    displayName: 'Hero Resources';
  };
  attributes: {
    artical_resource_cat_name: Schema.Attribute.String;
    description: Schema.Attribute.String;
    podcast_resource_cat_name: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_blog: Schema.Attribute.Relation<'oneToOne', 'api::blog.blog'>;
    select_podcast: Schema.Attribute.Relation<
      'oneToOne',
      'api::podcast.podcast'
    >;
    select_youtube: Schema.Attribute.Relation<
      'oneToOne',
      'api::youtube.youtube'
    >;
    title: Schema.Attribute.String;
    youtube_resource_cat_name: Schema.Attribute.String;
  };
}

export interface ResourcesResources extends Struct.ComponentSchema {
  collectionName: 'components_resources_resources';
  info: {
    displayName: 'Resources';
  };
  attributes: {
    blog: Schema.Attribute.Relation<'oneToOne', 'api::blog.blog'>;
    published: Schema.Attribute.Boolean;
    section_headline: Schema.Attribute.String;
    subtext: Schema.Attribute.String;
  };
}

export interface ResourcesSelectLatestArticle extends Struct.ComponentSchema {
  collectionName: 'components_resources_select_latest_articles';
  info: {
    description: '';
    displayName: 'Select Latest Article';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_lastest_blogs: Schema.Attribute.Relation<
      'oneToMany',
      'api::blog.blog'
    >;
    title: Schema.Attribute.String;
    view_all_link: Schema.Attribute.String;
  };
}

export interface ResourcesSelectLatestPodcast extends Struct.ComponentSchema {
  collectionName: 'components_resources_select_latest_podcasts';
  info: {
    description: '';
    displayName: 'Select Latest Podcast';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_latest_podcasts: Schema.Attribute.Relation<
      'oneToMany',
      'api::podcast.podcast'
    >;
    title: Schema.Attribute.String;
    view_all_link: Schema.Attribute.String;
  };
}

export interface ResourcesSelectLatestYoutube extends Struct.ComponentSchema {
  collectionName: 'components_resources_select_latest_youtubes';
  info: {
    description: '';
    displayName: 'Select Latest Youtube';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_lastest_youtubes: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube.youtube'
    >;
    title: Schema.Attribute.String;
    view_all_link: Schema.Attribute.String;
  };
}

export interface ResourcesSelectWebinars extends Struct.ComponentSchema {
  collectionName: 'components_resources_select_webinars';
  info: {
    description: '';
    displayName: 'Select Webinars';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    select_webinars: Schema.Attribute.Relation<
      'oneToMany',
      'api::webinar.webinar'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SeoEditor extends Struct.ComponentSchema {
  collectionName: 'components_seo_editors';
  info: {
    description: '';
    displayName: 'SEO Editor';
  };
  attributes: {
    editor: Schema.Attribute.Blocks & Schema.Attribute.Required;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_seos';
  info: {
    description: '';
    displayName: 'SEO';
  };
  attributes: {
    description: Schema.Attribute.String & Schema.Attribute.Required;
    h1: Schema.Attribute.String;
    keywords: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    robots: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMetaSocial extends Struct.ComponentSchema {
  collectionName: 'components_shared_meta_socials';
  info: {
    displayName: 'metaSocial';
    icon: 'project-diagram';
  };
  attributes: {
    description: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 65;
      }>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    socialNetwork: Schema.Attribute.Enumeration<['Facebook', 'Twitter']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    metaRobots: Schema.Attribute.String;
    metaSocial: Schema.Attribute.Component<'shared.meta-social', true>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaViewport: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SlidersIntegrationCardSlider extends Struct.ComponentSchema {
  collectionName: 'components_sliders_integration_card_sliders';
  info: {
    displayName: 'Integration Card Slider';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    component_caption: Schema.Attribute.Blocks;
    component_color: Schema.Attribute.Enumeration<['grey', 'navy_blue']>;
    integration_partner_cards: Schema.Attribute.Relation<
      'oneToMany',
      'api::integration-partner-card.integration-partner-card'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.Blocks;
  };
}

export interface SlidersSmallCustomerQuoteSlider
  extends Struct.ComponentSchema {
  collectionName: 'components_global_small_customer_quote_sliders';
  info: {
    description: '';
    displayName: 'Small Customer Quote Slider';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    small_customer_quote_cards: Schema.Attribute.Relation<
      'oneToMany',
      'api::small-customer-quote-card.small-customer-quote-card'
    >;
    title: Schema.Attribute.Blocks;
  };
}

export interface SlidersSolutionsSlider extends Struct.ComponentSchema {
  collectionName: 'components_sliders_solutions_sliders';
  info: {
    displayName: 'Solutions Slider';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    industry_cards: Schema.Attribute.Relation<
      'oneToMany',
      'api::industry-card.industry-card'
    >;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    section_caption: Schema.Attribute.Blocks;
    section_title: Schema.Attribute.Blocks;
  };
}

export interface SlidersTestimonialBox extends Struct.ComponentSchema {
  collectionName: 'components_sliders_testimonial_boxes';
  info: {
    displayName: 'Testimonial Box';
  };
  attributes: {
    customer_logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    customer_name: Schema.Attribute.String;
    customer_role: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    testimonial_text: Schema.Attribute.RichText;
    user_evidence_logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    user_evidence_text: Schema.Attribute.String;
  };
}

export interface SlidersTestimonialSlider extends Struct.ComponentSchema {
  collectionName: 'components_sliders_testimonial_sliders';
  info: {
    displayName: 'Testimonial Slider';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    slides: Schema.Attribute.Component<'sliders.testimonial-box', true>;
    title: Schema.Attribute.String;
  };
}

export interface SocialSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_social_social_links';
  info: {
    displayName: 'Social Links';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    social_name: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface SolutionSelectTestimonialByIndustry
  extends Struct.ComponentSchema {
  collectionName: 'components_solution_select_testimonial_by_industries';
  info: {
    description: '';
    displayName: 'Select Testimonial by Segment';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    solutions_testimonial_by_segment: Schema.Attribute.Relation<
      'oneToOne',
      'api::solutions-testimonial-by-industry.solutions-testimonial-by-industry'
    >;
  };
}

export interface SolutionSelectTestimonialByIndustryData
  extends Struct.ComponentSchema {
  collectionName: 'components_solution_select_testimonial_by_industry_data';
  info: {
    description: '';
    displayName: 'Select Testimonial by Industrys';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    solutions_testimonial_by_industrys: Schema.Attribute.Relation<
      'oneToOne',
      'api::solutions-testimonial-by-industry-data.solutions-testimonial-by-industry-data'
    >;
  };
}

export interface SolutionSolutionsFeatureWithCategory
  extends Struct.ComponentSchema {
  collectionName: 'components_solution_solutions_feature_with_categories';
  info: {
    displayName: 'Solutions Feature with Category';
  };
  attributes: {
    button: Schema.Attribute.Component<'global.button', false>;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    solution_by_industry_features: Schema.Attribute.Relation<
      'oneToMany',
      'api::solution-by-industry-feature.solution-by-industry-feature'
    >;
    title: Schema.Attribute.String;
  };
}

export interface StorylaneDemoStorylaneEmbeddedVideoComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_storylane_demo_storylane_embedded_video_component_s';
  info: {
    displayName: 'Storylane Embedded Video (Component)';
  };
  attributes: {
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    storylane_embedded_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::storylane-embedded-video.storylane-embedded-video'
    >;
  };
}

export interface TestimonialsLargeTestimonialBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_testimonials_large_testimonial_blocks';
  info: {
    description: '';
    displayName: 'Large Testimonial Block';
  };
  attributes: {
    customer_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    customer_name: Schema.Attribute.String;
    customer_role: Schema.Attribute.String;
    data_1_number: Schema.Attribute.String;
    data_1_text: Schema.Attribute.String;
    data_2_number: Schema.Attribute.String;
    data_2_text: Schema.Attribute.String;
    grid_background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    headline: Schema.Attribute.String;
    published: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    star_rating: Schema.Attribute.Integer;
    testimonial_text: Schema.Attribute.RichText;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'accordion.accordion-selected-features': AccordionAccordionSelectedFeatures;
      'accordion.product-feat-tabs': AccordionProductFeatTabs;
      'accordion.product-features-tabs-accordion-repeatable': AccordionProductFeaturesTabsAccordionRepeatable;
      'accordion.select-feature-tabs': AccordionSelectFeatureTabs;
      'blogs.related-blogs': BlogsRelatedBlogs;
      'blogs.select-all-blog': BlogsSelectAllBlog;
      'blogs.select-latest-single-blog': BlogsSelectLatestSingleBlog;
      'book-demo.book-demo-form': BookDemoBookDemoForm;
      'book-demo.hero-block': BookDemoHeroBlock;
      'careers.hero-block': CareersHeroBlock;
      'careers.ready-to-join-our-crew': CareersReadyToJoinOurCrew;
      'careers.social-media': CareersSocialMedia;
      'company.contact-us-form': CompanyContactUsForm;
      'company.hero-block': CompanyHeroBlock;
      'company.leadership-slide': CompanyLeadershipSlide;
      'company.leadership-slider': CompanyLeadershipSlider;
      'company.referral-form': CompanyReferralForm;
      'company.text-block': CompanyTextBlock;
      'company.two-column-text-block': CompanyTwoColumnTextBlock;
      'comparison.card': ComparisonCard;
      'comparison.comparison-card': ComparisonComparisonCard;
      'comparison.comparison-company-ratings': ComparisonComparisonCompanyRatings;
      'comparison.comparison-company-ratings-repeatable': ComparisonComparisonCompanyRatingsRepeatable;
      'comparison.comparison-rating': ComparisonComparisonRating;
      'comparison.comparison-table': ComparisonComparisonTable;
      'comparison.comparison-table-new': ComparisonComparisonTableNew;
      'comparison.comparison-table-repeatable': ComparisonComparisonTableRepeatable;
      'comparison.competitor-score-new': ComparisonCompetitorScoreNew;
      'comparison.table-data': ComparisonTableData;
      'comparison.table-data-new': ComparisonTableDataNew;
      'comparison.testimonial': ComparisonTestimonial;
      'comparison.testimonial-block-component': ComparisonTestimonialBlockComponent;
      'comparison.testimonial-block-component-repeatable': ComparisonTestimonialBlockComponentRepeatable;
      'contractor-calculato.hero-block': ContractorCalculatoHeroBlock;
      'contractor-calculato.section-calculations': ContractorCalculatoSectionCalculations;
      'contractor-calculato.section-invoices-and-payment': ContractorCalculatoSectionInvoicesAndPayment;
      'cta.cta-button': CtaCtaButton;
      'cta.in-line-large-cta': CtaInLineLargeCta;
      'customer-storie.customer-storie-block': CustomerStorieCustomerStorieBlock;
      'customer-storie.customer-stories-data': CustomerStorieCustomerStoriesData;
      'faq.content-cta-block': FaqContentCtaBlock;
      'faq.fa-qs': FaqFaQs;
      'faq.faq-block-structured': FaqFaqBlockStructured;
      'faq.faqs': FaqFaqs;
      'faq.hero-block-without-image': FaqHeroBlockWithoutImage;
      'faq.small-faq-block': FaqSmallFaqBlock;
      'feature-card.card': FeatureCardCard;
      'feature.challenge-progress-block': FeatureChallengeProgressBlock;
      'feature.feature-group': FeatureFeatureGroup;
      'feature.feature-types': FeatureFeatureTypes;
      'feature.features-without-pages': FeatureFeaturesWithoutPages;
      'feature.info-hero-block': FeatureInfoHeroBlock;
      'feature.select-features': FeatureSelectFeatures;
      'feature.simple-feature-tabs': FeatureSimpleFeatureTabs;
      'feature.small-faq-block': FeatureSmallFaqBlock;
      'generic.badges': GenericBadges;
      'generic.customer-story-slide': GenericCustomerStorySlide;
      'generic.image-block': GenericImageBlock;
      'generic.image-text-description-url': GenericImageTextDescriptionUrl;
      'generic.image-text-url': GenericImageTextUrl;
      'generic.product-core-feature': GenericProductCoreFeature;
      'generic.product-feature-accordion': GenericProductFeatureAccordion;
      'generic.richtext': GenericRichtext;
      'generic.text': GenericText;
      'generic.text-and-image-content-block': GenericTextAndImageContentBlock;
      'generic.text-description': GenericTextDescription;
      'generic.text-url-description': GenericTextUrlDescription;
      'global.2-column-content': Global2ColumnContent;
      'global.button': GlobalButton;
      'global.challenge-progress': GlobalChallengeProgress;
      'global.cta-graphic': GlobalCtaGraphic;
      'global.cta-graphic-with-image': GlobalCtaGraphicWithImage;
      'global.customer-logo-carousel': GlobalCustomerLogoCarousel;
      'global.customer-story-slider': GlobalCustomerStorySlider;
      'global.customer-video-carousel': GlobalCustomerVideoCarousel;
      'global.customers-show-case': GlobalCustomersShowCase;
      'global.demo-form-page': GlobalDemoFormPage;
      'global.embed-4-videos-v2': GlobalEmbed4VideosV2;
      'global.embedded-video': GlobalEmbeddedVideo;
      'global.embeds-4-videos': GlobalEmbeds4Videos;
      'global.feature-tabs-ui-images': GlobalFeatureTabsUiImages;
      'global.gated-tool': GlobalGatedTool;
      'global.global-cta-graphic': GlobalGlobalCtaGraphic;
      'global.global-customer-story-slider': GlobalGlobalCustomerStorySlider;
      'global.headline-text': GlobalHeadlineText;
      'global.hero-block-image': GlobalHeroBlockImage;
      'global.hero-block-large': GlobalHeroBlockLarge;
      'global.hero-block-medium': GlobalHeroBlockMedium;
      'global.hero-block-medium-bullet-point': GlobalHeroBlockMediumBulletPoint;
      'global.home-centered-hero-bullets': GlobalHomeCenteredHeroBullets;
      'global.homepage-hero-centered': GlobalHomepageHeroCentered;
      'global.icon-box': GlobalIconBox;
      'global.in-line-cta': GlobalInLineCta;
      'global.inputs': GlobalInputs;
      'global.integrations': GlobalIntegrations;
      'global.large-testimonial-image-left-block': GlobalLargeTestimonialImageLeftBlock;
      'global.large-testimonial-image-right': GlobalLargeTestimonialImageRight;
      'global.logos-carousel': GlobalLogosCarousel;
      'global.numbers': GlobalNumbers;
      'global.performance-metrics-block': GlobalPerformanceMetricsBlock;
      'global.product-core-features': GlobalProductCoreFeatures;
      'global.product-feature': GlobalProductFeature;
      'global.product-feature-block': GlobalProductFeatureBlock;
      'global.product-feature-block-content': GlobalProductFeatureBlockContent;
      'global.product-summary-block': GlobalProductSummaryBlock;
      'global.resources-bento-component': GlobalResourcesBentoComponent;
      'global.resources-bento-component-v2': GlobalResourcesBentoComponentV2;
      'global.responsive-hero-block': GlobalResponsiveHeroBlock;
      'global.results-cta': GlobalResultsCta;
      'global.single-title': GlobalSingleTitle;
      'global.social-proof-component': GlobalSocialProofComponent;
      'global.tab': GlobalTab;
      'global.three-cta-blocks': GlobalThreeCtaBlocks;
      'global.title-description-image': GlobalTitleDescriptionImage;
      'global.title-image': GlobalTitleImage;
      'global.trusted-by-logos-with-hover-quote-card': GlobalTrustedByLogosWithHoverQuoteCard;
      'global.value-proposition-white': GlobalValuePropositionWhite;
      'global.values-block': GlobalValuesBlock;
      'global.values-block-data': GlobalValuesBlockData;
      'global.values-block-v2': GlobalValuesBlockV2;
      'global.video-testimonial-block': GlobalVideoTestimonialBlock;
      'layout.margin': LayoutMargin;
      'menu.feature-item': MenuFeatureItem;
      'menu.links': MenuLinks;
      'menu.menu-item': MenuMenuItem;
      'menu.nav-items': MenuNavItems;
      'menu.sub-menu': MenuSubMenu;
      'menu.sub-menu-items': MenuSubMenuItems;
      'mobile-app.mobile-app-hero-block': MobileAppMobileAppHeroBlock;
      'mobile-app.mobile-product-feature': MobileAppMobileProductFeature;
      'mobile-app.mobile-product-feature-data': MobileAppMobileProductFeatureData;
      'partners.feature-block-data': PartnersFeatureBlockData;
      'partners.hero-block-partners': PartnersHeroBlockPartners;
      'partners.join-partner-program': PartnersJoinPartnerProgram;
      'partners.logo-link': PartnersLogoLink;
      'partners.product-feature-block-with-logo-data': PartnersProductFeatureBlockWithLogoData;
      'partners.tab-block': PartnersTabBlock;
      'partners.tab-data': PartnersTabData;
      'partners.value-proposition-block': PartnersValuePropositionBlock;
      'podcasts.hosted-by': PodcastsHostedBy;
      'podcasts.select-all-podcast': PodcastsSelectAllPodcast;
      'podcasts.select-latest-single-podcast': PodcastsSelectLatestSinglePodcast;
      'pricing.pricing-data': PricingPricingData;
      'pricing.pricing-package': PricingPricingPackage;
      'pricing.pricing-points': PricingPricingPoints;
      'pricing.supercharge-your-experience': PricingSuperchargeYourExperience;
      'pricing.tab': PricingTab;
      'ratings.g2-rating': RatingsG2Rating;
      'resources.hero-resources': ResourcesHeroResources;
      'resources.resources': ResourcesResources;
      'resources.select-latest-article': ResourcesSelectLatestArticle;
      'resources.select-latest-podcast': ResourcesSelectLatestPodcast;
      'resources.select-latest-youtube': ResourcesSelectLatestYoutube;
      'resources.select-webinars': ResourcesSelectWebinars;
      'seo.editor': SeoEditor;
      'seo.seo': SeoSeo;
      'shared.meta-social': SharedMetaSocial;
      'shared.seo': SharedSeo;
      'sliders.integration-card-slider': SlidersIntegrationCardSlider;
      'sliders.small-customer-quote-slider': SlidersSmallCustomerQuoteSlider;
      'sliders.solutions-slider': SlidersSolutionsSlider;
      'sliders.testimonial-box': SlidersTestimonialBox;
      'sliders.testimonial-slider': SlidersTestimonialSlider;
      'social.social-links': SocialSocialLinks;
      'solution.select-testimonial-by-industry': SolutionSelectTestimonialByIndustry;
      'solution.select-testimonial-by-industry-data': SolutionSelectTestimonialByIndustryData;
      'solution.solutions-feature-with-category': SolutionSolutionsFeatureWithCategory;
      'storylane-demo.storylane-embedded-video-component': StorylaneDemoStorylaneEmbeddedVideoComponent;
      'testimonials.large-testimonial-block': TestimonialsLargeTestimonialBlock;
    }
  }
}
