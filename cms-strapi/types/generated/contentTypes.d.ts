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
    adminPermissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::permission'
    >;
    adminUserOwner: Schema.Attribute.Relation<'manyToOne', 'admin::user'>;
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
    kind: Schema.Attribute.Enumeration<['content-api', 'admin']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'content-api'>;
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

export interface AdminAuditLog extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_audit_logs';
  info: {
    displayName: 'Audit Log';
    pluralName: 'audit-logs';
    singularName: 'audit-log';
  };
  options: {
    draftAndPublish: false;
    timestamps: false;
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
    date: Schema.Attribute.DateTime & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::audit-log'> &
      Schema.Attribute.Private;
    payload: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    user: Schema.Attribute.Relation<'oneToOne', 'admin::user'>;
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
    apiToken: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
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
    metadata: Schema.Attribute.JSON & Schema.Attribute.Private;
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
    apiTokens: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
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
    resetPasswordTokenExpiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiAboutPageAboutPage extends Struct.SingleTypeSchema {
  collectionName: 'about_pages';
  info: {
    displayName: 'About Us Page';
    pluralName: 'about-pages';
    singularName: 'about-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_btn1_link: Schema.Attribute.String;
    cta_btn1_text: Schema.Attribute.String;
    cta_btn2_link: Schema.Attribute.String;
    cta_btn2_text: Schema.Attribute.String;
    cta_subtitle: Schema.Attribute.Text;
    cta_title: Schema.Attribute.String;
    legacy_card_heading: Schema.Attribute.String;
    legacy_description: Schema.Attribute.Text;
    legacy_image: Schema.Attribute.String;
    legacy_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    legacy_p1: Schema.Attribute.Text;
    legacy_p2: Schema.Attribute.Text;
    legacy_p3: Schema.Attribute.Text;
    legacy_subtitle: Schema.Attribute.String;
    legacy_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::about-page.about-page'
    > &
      Schema.Attribute.Private;
    mission_description: Schema.Attribute.Text;
    mission_title: Schema.Attribute.String;
    principal_department: Schema.Attribute.String;
    principal_description: Schema.Attribute.Text;
    principal_designation: Schema.Attribute.String;
    principal_experience: Schema.Attribute.String;
    principal_image: Schema.Attribute.String;
    principal_image_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos'
    >;
    principal_name: Schema.Attribute.String;
    principal_qualification: Schema.Attribute.String;
    principal_quote: Schema.Attribute.Text;
    principal_subtitle: Schema.Attribute.String;
    principal_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    sister_institutions: Schema.Attribute.Component<
      'vpc.sister-institution',
      true
    >;
    sisters_description: Schema.Attribute.Text;
    sisters_subtitle: Schema.Attribute.String;
    sisters_title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    versatility_heading: Schema.Attribute.String;
    versatility_items: Schema.Attribute.Component<'vpc.tag-text', true>;
    vision_description: Schema.Attribute.Text;
    vision_title: Schema.Attribute.String;
    vistas_schools: Schema.Attribute.Component<'vpc.vistas-school', true>;
    welcome_paragraph_1: Schema.Attribute.Text;
    welcome_paragraph_2: Schema.Attribute.Text;
    welcome_paragraph_3: Schema.Attribute.Text;
    welcome_subtitle: Schema.Attribute.String;
    welcome_title: Schema.Attribute.String;
  };
}

export interface ApiAntiRaggingPageAntiRaggingPage
  extends Struct.SingleTypeSchema {
  collectionName: 'anti_ragging_pages';
  info: {
    displayName: 'Anti-Ragging Page';
    pluralName: 'anti-ragging-pages';
    singularName: 'anti-ragging-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    campus_cell: Schema.Attribute.String;
    cells: Schema.Attribute.Component<'vpc.protection-cell', true>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::anti-ragging-page.anti-ragging-page'
    > &
      Schema.Attribute.Private;
    national_portal: Schema.Attribute.String;
    national_tollfree: Schema.Attribute.String;
    policy_consequences: Schema.Attribute.Component<'vpc.text-line', true>;
    policy_p1: Schema.Attribute.Text;
    policy_p2: Schema.Attribute.Text;
    policy_quote: Schema.Attribute.Text;
    policy_subtitle: Schema.Attribute.String;
    policy_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    report_description: Schema.Attribute.Text;
    report_subtitle: Schema.Attribute.String;
    report_title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiContactPageContactPage extends Struct.SingleTypeSchema {
  collectionName: 'contact_pages';
  info: {
    displayName: 'Contact Us Page';
    pluralName: 'contact-pages';
    singularName: 'contact-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    address_badge: Schema.Attribute.String;
    address_institution: Schema.Attribute.String;
    address_text: Schema.Attribute.Text;
    address_title: Schema.Attribute.String;
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    commute_cards: Schema.Attribute.Component<'vpc.commute-card', true>;
    commute_description: Schema.Attribute.Text;
    commute_subtitle: Schema.Attribute.String;
    commute_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email_badge: Schema.Attribute.String;
    email_title: Schema.Attribute.String;
    email_website: Schema.Attribute.String;
    header_description: Schema.Attribute.Text;
    header_subtitle: Schema.Attribute.String;
    header_title: Schema.Attribute.String;
    hours_badge: Schema.Attribute.String;
    hours_saturday: Schema.Attribute.String;
    hours_sunday: Schema.Attribute.String;
    hours_title: Schema.Attribute.String;
    hours_weekday: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::contact-page.contact-page'
    > &
      Schema.Attribute.Private;
    map_direction_link: Schema.Attribute.Text;
    map_embed_url: Schema.Attribute.Text;
    map_gps: Schema.Attribute.String;
    map_subtitle: Schema.Attribute.Text;
    map_title: Schema.Attribute.String;
    phone_badge: Schema.Attribute.String;
    phone_hours: Schema.Attribute.Text;
    phone_label: Schema.Attribute.String;
    phone_number: Schema.Attribute.String;
    phone_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCoursesPageCoursesPage extends Struct.SingleTypeSchema {
  collectionName: 'courses_pages';
  info: {
    displayName: 'Courses Page';
    pluralName: 'courses-pages';
    singularName: 'courses-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_badge: Schema.Attribute.String;
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_badge: Schema.Attribute.String;
    cta_btn1_link: Schema.Attribute.String;
    cta_btn1_text: Schema.Attribute.String;
    cta_btn2_link: Schema.Attribute.String;
    cta_btn2_text: Schema.Attribute.String;
    cta_collage_images: Schema.Attribute.Media<'images', true>;
    cta_subtitle: Schema.Attribute.Text;
    cta_title: Schema.Attribute.String;
    eligibility_hsc_requirement: Schema.Attribute.Text;
    eligibility_lateral_entry: Schema.Attribute.Text;
    eligibility_subtitle: Schema.Attribute.String;
    eligibility_title: Schema.Attribute.String;
    highlight_approval: Schema.Attribute.String;
    highlight_credits: Schema.Attribute.String;
    highlight_curriculum: Schema.Attribute.String;
    highlight_duration: Schema.Attribute.String;
    highlight_level: Schema.Attribute.String;
    highlight_medium: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::courses-page.courses-page'
    > &
      Schema.Attribute.Private;
    overview_badge: Schema.Attribute.String;
    overview_desc_p1: Schema.Attribute.Text;
    overview_desc_p2: Schema.Attribute.Text;
    overview_image: Schema.Attribute.String;
    overview_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    overview_pill: Schema.Attribute.String;
    overview_subtitle: Schema.Attribute.String;
    overview_title: Schema.Attribute.String;
    proposed_courses: Schema.Attribute.Component<'vpc.proposed-course', true>;
    publishedAt: Schema.Attribute.DateTime;
    semester_outline: Schema.Attribute.Component<'vpc.semester-outline', true>;
    syllabus_pdf: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEnquiryPageEnquiryPage extends Struct.SingleTypeSchema {
  collectionName: 'enquiry_pages';
  info: {
    displayName: 'Enquiry Page';
    pluralName: 'enquiry-pages';
    singularName: 'enquiry-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    helpdesk_hours: Schema.Attribute.Text;
    helpdesk_phone: Schema.Attribute.String;
    intro_badge_pill: Schema.Attribute.String;
    intro_description: Schema.Attribute.Text;
    intro_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::enquiry-page.enquiry-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    why_apply_items: Schema.Attribute.Component<'vpc.title-desc-card', true>;
    why_apply_title: Schema.Attribute.String;
  };
}

export interface ApiEnquiryEnquiry extends Struct.CollectionTypeSchema {
  collectionName: 'enquiries';
  info: {
    displayName: 'Enquiry';
    pluralName: 'enquiries';
    singularName: 'enquiry';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    city: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::enquiry.enquiry'
    > &
      Schema.Attribute.Private;
    message: Schema.Attribute.Text;
    phone: Schema.Attribute.String & Schema.Attribute.Required;
    pqc_encrypted_payload: Schema.Attribute.JSON;
    program: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    qualification: Schema.Attribute.String;
    source_page: Schema.Attribute.String;
    status: Schema.Attribute.Enumeration<
      ['new', 'contacted', 'enrolled', 'closed']
    > &
      Schema.Attribute.DefaultTo<'new'>;
    student_name: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEventEvent extends Struct.CollectionTypeSchema {
  collectionName: 'events';
  info: {
    displayName: 'Event';
    pluralName: 'events';
    singularName: 'event';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    category: Schema.Attribute.String;
    category_color: Schema.Attribute.Enumeration<
      ['blue', 'amber', 'maroon', 'green']
    > &
      Schema.Attribute.DefaultTo<'blue'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.String;
    day: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    flyer_image: Schema.Attribute.Media<'images'>;
    full_content: Schema.Attribute.Text;
    gallery_images: Schema.Attribute.Media<'images', true>;
    link: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::event.event'> &
      Schema.Attribute.Private;
    month: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.String;
    time: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    venue: Schema.Attribute.String;
    year: Schema.Attribute.String;
  };
}

export interface ApiFacilitiesPageFacilitiesPage
  extends Struct.SingleTypeSchema {
  collectionName: 'facilities_pages';
  info: {
    displayName: 'Facilities Page';
    pluralName: 'facilities-pages';
    singularName: 'facilities-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    amenities: Schema.Attribute.Component<'vpc.amenity-card', true>;
    amenities_description: Schema.Attribute.Text;
    amenities_subtitle: Schema.Attribute.String;
    amenities_title: Schema.Attribute.String;
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::facilities-page.facilities-page'
    > &
      Schema.Attribute.Private;
    overview_campus_front_img: Schema.Attribute.String;
    overview_campus_front_img_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos'
    >;
    overview_description_1: Schema.Attribute.Text;
    overview_description_2: Schema.Attribute.Text;
    overview_hospital_info: Schema.Attribute.String;
    overview_lab_count: Schema.Attribute.String;
    overview_location_sub: Schema.Attribute.String;
    overview_location_tag: Schema.Attribute.String;
    overview_subtitle: Schema.Attribute.String;
    overview_title: Schema.Attribute.String;
    placements_badge: Schema.Attribute.String;
    placements_btn_link: Schema.Attribute.String;
    placements_btn_text: Schema.Attribute.String;
    placements_description_1: Schema.Attribute.Text;
    placements_description_2: Schema.Attribute.Text;
    placements_stat_1_lbl: Schema.Attribute.String;
    placements_stat_1_val: Schema.Attribute.String;
    placements_stat_2_lbl: Schema.Attribute.String;
    placements_stat_2_val: Schema.Attribute.String;
    placements_stat_3_lbl: Schema.Attribute.String;
    placements_stat_3_val: Schema.Attribute.String;
    placements_stat_4_lbl: Schema.Attribute.String;
    placements_stat_4_val: Schema.Attribute.String;
    placements_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    specialized_labs: Schema.Attribute.Component<'vpc.amenity-card', true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFacultiesPageFacultiesPage extends Struct.SingleTypeSchema {
  collectionName: 'faculties_pages';
  info: {
    displayName: 'Faculties Page';
    pluralName: 'faculties-pages';
    singularName: 'faculties-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_badge: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    intro_description: Schema.Attribute.Text;
    intro_subtitle: Schema.Attribute.String;
    intro_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::faculties-page.faculties-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiFacultyFaculty extends Struct.CollectionTypeSchema {
  collectionName: 'faculties';
  info: {
    displayName: 'Faculty';
    pluralName: 'faculties';
    singularName: 'faculty';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    achievements: Schema.Attribute.JSON;
    badge: Schema.Attribute.String;
    cadre: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    department: Schema.Attribute.String;
    dept_color: Schema.Attribute.String;
    dept_slug: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    designation: Schema.Attribute.String;
    email: Schema.Attribute.String;
    experience: Schema.Attribute.String;
    featured: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    image: Schema.Attribute.String;
    is_doctorate: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::faculty.faculty'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    office: Schema.Attribute.String;
    photo: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    publishedAt: Schema.Attribute.DateTime;
    qualification: Schema.Attribute.String;
    slug: Schema.Attribute.String & Schema.Attribute.Unique;
    sno: Schema.Attribute.Integer;
    specializations: Schema.Attribute.JSON;
    subjects: Schema.Attribute.JSON;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiGrievanceGrievance extends Struct.CollectionTypeSchema {
  collectionName: 'grievances';
  info: {
    displayName: 'Grievance';
    pluralName: 'grievances';
    singularName: 'grievance';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    incident_details: Schema.Attribute.Text & Schema.Attribute.Required;
    incident_location: Schema.Attribute.String;
    incident_type: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::grievance.grievance'
    > &
      Schema.Attribute.Private;
    pqc_encrypted_payload: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['received', 'under_review', 'resolved']
    > &
      Schema.Attribute.DefaultTo<'received'>;
    student_contact: Schema.Attribute.String;
    student_name: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHighlightHighlight extends Struct.CollectionTypeSchema {
  collectionName: 'highlights';
  info: {
    displayName: 'Highlight & Circular';
    pluralName: 'highlights';
    singularName: 'highlight';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    badge: Schema.Attribute.String;
    category: Schema.Attribute.Enumeration<
      ['pci', 'curriculum', 'infrastructure', 'concluded']
    > &
      Schema.Attribute.DefaultTo<'pci'>;
    category_name: Schema.Attribute.String;
    circular_no: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.String;
    gallery_images: Schema.Attribute.Media<'images', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::highlight.highlight'
    > &
      Schema.Attribute.Private;
    notice_image: Schema.Attribute.String;
    notice_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    primary_btn_link: Schema.Attribute.String;
    primary_btn_text: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.String & Schema.Attribute.Unique;
    summary: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHighlightsPageHighlightsPage
  extends Struct.SingleTypeSchema {
  collectionName: 'highlights_pages';
  info: {
    displayName: 'Highlights Page';
    pluralName: 'highlights-pages';
    singularName: 'highlights-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    intro_subtitle: Schema.Attribute.Text;
    intro_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::highlights-page.highlights-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHomePageHomePage extends Struct.SingleTypeSchema {
  collectionName: 'home_pages';
  info: {
    displayName: 'Home Page';
    pluralName: 'home-pages';
    singularName: 'home-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    comparative_faqs: Schema.Attribute.Component<'vpc.faq-item', true>;
    course_spotlight_badge: Schema.Attribute.String;
    course_spotlight_desc: Schema.Attribute.Text;
    course_spotlight_description: Schema.Attribute.Text;
    course_spotlight_heading: Schema.Attribute.String;
    course_spotlight_image: Schema.Attribute.String;
    course_spotlight_image_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos'
    >;
    course_spotlight_pill: Schema.Attribute.String;
    course_spotlight_subtitle: Schema.Attribute.String;
    course_spotlight_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_btn_link: Schema.Attribute.String;
    cta_btn_text: Schema.Attribute.String;
    cta_primary_link: Schema.Attribute.String;
    cta_primary_text: Schema.Attribute.String;
    cta_secondary_link: Schema.Attribute.String;
    cta_secondary_text: Schema.Attribute.String;
    cta_subtitle: Schema.Attribute.Text;
    cta_title: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    events_col_title: Schema.Attribute.String;
    events_section_description: Schema.Attribute.Text;
    events_section_subtitle: Schema.Attribute.String;
    events_section_title: Schema.Attribute.String;
    faq_items: Schema.Attribute.Component<'vpc.faq-item', true>;
    faqs_description: Schema.Attribute.Text;
    faqs_subtitle: Schema.Attribute.String;
    faqs_title: Schema.Attribute.String;
    helpline_label: Schema.Attribute.String;
    helpline_number: Schema.Attribute.String;
    hero_emblem_media: Schema.Attribute.Media<'images'>;
    hero_image: Schema.Attribute.String;
    hero_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    hero_video_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    highlights_col_badge: Schema.Attribute.String;
    highlights_col_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::home-page.home-page'
    > &
      Schema.Attribute.Private;
    pill_badge: Schema.Attribute.String;
    pillars: Schema.Attribute.Component<'vpc.pillar-card', true>;
    pillars_eyebrow: Schema.Attribute.String;
    pillars_subtitle: Schema.Attribute.Text;
    pillars_title: Schema.Attribute.String;
    placement_achiever_cards: Schema.Attribute.Component<
      'vpc.section-item',
      true
    >;
    placement_gallery_images: Schema.Attribute.Media<'images', true>;
    placements_desc_p1: Schema.Attribute.Text;
    placements_desc_p2: Schema.Attribute.Text;
    placements_stat_1_label: Schema.Attribute.String;
    placements_stat_1_num: Schema.Attribute.String;
    placements_stat_2_label: Schema.Attribute.String;
    placements_stat_2_num: Schema.Attribute.String;
    placements_stat_3_label: Schema.Attribute.String;
    placements_stat_3_num: Schema.Attribute.String;
    placements_stat_4_label: Schema.Attribute.String;
    placements_stat_4_num: Schema.Attribute.String;
    placements_stat_5_label: Schema.Attribute.String;
    placements_stat_5_num: Schema.Attribute.String;
    placements_subtitle: Schema.Attribute.String;
    placements_title: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    recruiting_partners: Schema.Attribute.Text;
    research_hub_description: Schema.Attribute.Text;
    research_hub_subtitle: Schema.Attribute.String;
    research_hub_title: Schema.Attribute.String;
    research_labs: Schema.Attribute.Component<'vpc.research-lab', true>;
    title_highlight: Schema.Attribute.String;
    title_main: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_mp4: Schema.Attribute.String;
  };
}

export interface ApiLeadershipPageLeadershipPage
  extends Struct.SingleTypeSchema {
  collectionName: 'leadership_pages';
  info: {
    displayName: 'Leadership Page';
    pluralName: 'leadership-pages';
    singularName: 'leadership-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_btn1_link: Schema.Attribute.String;
    cta_btn1_text: Schema.Attribute.String;
    cta_btn2_link: Schema.Attribute.String;
    cta_btn2_text: Schema.Attribute.String;
    cta_subtitle: Schema.Attribute.Text;
    cta_title: Schema.Attribute.String;
    gov_cards: Schema.Attribute.Component<'vpc.title-desc-card', true>;
    gov_description: Schema.Attribute.Text;
    gov_subtitle: Schema.Attribute.String;
    gov_title: Schema.Attribute.String;
    header_description: Schema.Attribute.Text;
    header_subtitle: Schema.Attribute.String;
    header_title: Schema.Attribute.String;
    leaders: Schema.Attribute.Component<'vpc.leader-card', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::leadership-page.leadership-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPageContentPageContent extends Struct.CollectionTypeSchema {
  collectionName: 'page_contents';
  info: {
    description: 'Heading-wise editable content for every website menu';
    displayName: 'Page Content';
    pluralName: 'page-contents';
    singularName: 'page-content';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::page-content.page-content'
    > &
      Schema.Attribute.Private;
    page_key: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    sections: Schema.Attribute.Component<'vpc.page-section', true>;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSeoConfigSeoConfig extends Struct.SingleTypeSchema {
  collectionName: 'seo_configs';
  info: {
    displayName: 'SEO Config';
    pluralName: 'seo-configs';
    singularName: 'seo-config';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    aeo_engine: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    geo_engine: Schema.Attribute.JSON;
    global_seo: Schema.Attribute.JSON;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::seo-config.seo-config'
    > &
      Schema.Attribute.Private;
    pages: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSiteSettingSiteSetting extends Struct.SingleTypeSchema {
  collectionName: 'site_settings';
  info: {
    displayName: 'Site Setting';
    pluralName: 'site-settings';
    singularName: 'site-setting';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    admission_status: Schema.Attribute.Text;
    announcement_text: Schema.Attribute.Text;
    anti_ragging_tollfree: Schema.Attribute.String;
    campus_address: Schema.Attribute.Text;
    college_name: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email_admissions: Schema.Attribute.String;
    email_primary: Schema.Attribute.String;
    favicon_media: Schema.Attribute.Media<'images'>;
    footer_about_text: Schema.Attribute.Text;
    footer_badge_1: Schema.Attribute.String;
    footer_badge_2: Schema.Attribute.String;
    footer_copyright: Schema.Attribute.Text;
    footer_logo_media: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::site-setting.site-setting'
    > &
      Schema.Attribute.Private;
    logo_image: Schema.Attribute.String;
    logo_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    nav_apply_link: Schema.Attribute.String;
    nav_apply_text: Schema.Attribute.String;
    parent_name: Schema.Attribute.String;
    phone_primary: Schema.Attribute.String;
    phone_secondary: Schema.Attribute.String;
    preloader_video: Schema.Attribute.String;
    preloader_video_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos'
    >;
    publishedAt: Schema.Attribute.DateTime;
    social_facebook: Schema.Attribute.String;
    social_instagram: Schema.Attribute.String;
    social_linkedin: Schema.Attribute.String;
    social_twitter: Schema.Attribute.String;
    social_youtube: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    working_hours: Schema.Attribute.Text;
  };
}

export interface ApiStudentCornerPageStudentCornerPage
  extends Struct.SingleTypeSchema {
  collectionName: 'student_corner_pages';
  info: {
    displayName: 'Student Corner Page';
    pluralName: 'student-corner-pages';
    singularName: 'student-corner-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    banner_image: Schema.Attribute.String;
    banner_image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    banner_subtitle: Schema.Attribute.Text;
    banner_title: Schema.Attribute.String;
    clubs: Schema.Attribute.Component<'vpc.student-club', true>;
    clubs_description: Schema.Attribute.Text;
    clubs_subtitle: Schema.Attribute.String;
    clubs_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    cta_btn1_link: Schema.Attribute.String;
    cta_btn1_text: Schema.Attribute.String;
    cta_btn2_link: Schema.Attribute.String;
    cta_btn2_text: Schema.Attribute.String;
    cta_subtitle: Schema.Attribute.Text;
    cta_title: Schema.Attribute.String;
    discussion_threads: Schema.Attribute.Component<
      'vpc.discussion-thread',
      true
    >;
    discussions_description: Schema.Attribute.Text;
    discussions_subtitle: Schema.Attribute.String;
    discussions_title: Schema.Attribute.String;
    gallery_description: Schema.Attribute.Text;
    gallery_items: Schema.Attribute.Component<'vpc.gallery-item', true>;
    gallery_subtitle: Schema.Attribute.String;
    gallery_title: Schema.Attribute.String;
    live_events: Schema.Attribute.Component<'vpc.live-event', true>;
    live_events_description: Schema.Attribute.Text;
    live_events_subtitle: Schema.Attribute.String;
    live_events_title: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::student-corner-page.student-corner-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sports_description: Schema.Attribute.Text;
    sports_facilities: Schema.Attribute.Component<'vpc.sports-facility', true>;
    sports_subtitle: Schema.Attribute.String;
    sports_title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSyllabusCurriculumSyllabusCurriculum
  extends Struct.SingleTypeSchema {
  collectionName: 'syllabus_curriculums';
  info: {
    displayName: 'Syllabus Curriculum';
    pluralName: 'syllabus-curriculums';
    singularName: 'syllabus-curriculum';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    data: Schema.Attribute.JSON;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::syllabus-curriculum.syllabus-curriculum'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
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
    failureReason: Schema.Attribute.Enumeration<
      ['missed_schedule', 'failed_before_upgrade']
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releaseCondition: Schema.Attribute.Enumeration<
      ['all_or_nothing', 'allow_partial']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'all_or_nothing'>;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'partial', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    totalPublishedEntries: Schema.Attribute.Integer;
    totalSkippedEntries: Schema.Attribute.Integer;
    totalUnpublishedEntries: Schema.Attribute.Integer;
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
    outcome: Schema.Attribute.Enumeration<
      [
        'published',
        'unpublished',
        'skipped_invalid',
        'skipped_not_approved',
        'skipped_error',
        'skipped_held',
        'skipped_missed',
      ]
    >;
    publishedAt: Schema.Attribute.DateTime;
    reason: Schema.Attribute.JSON;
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
    focalPoint: Schema.Attribute.JSON;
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
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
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
  export namespace Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::audit-log': AdminAuditLog;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::about-page.about-page': ApiAboutPageAboutPage;
      'api::anti-ragging-page.anti-ragging-page': ApiAntiRaggingPageAntiRaggingPage;
      'api::contact-page.contact-page': ApiContactPageContactPage;
      'api::courses-page.courses-page': ApiCoursesPageCoursesPage;
      'api::enquiry-page.enquiry-page': ApiEnquiryPageEnquiryPage;
      'api::enquiry.enquiry': ApiEnquiryEnquiry;
      'api::event.event': ApiEventEvent;
      'api::facilities-page.facilities-page': ApiFacilitiesPageFacilitiesPage;
      'api::faculties-page.faculties-page': ApiFacultiesPageFacultiesPage;
      'api::faculty.faculty': ApiFacultyFaculty;
      'api::grievance.grievance': ApiGrievanceGrievance;
      'api::highlight.highlight': ApiHighlightHighlight;
      'api::highlights-page.highlights-page': ApiHighlightsPageHighlightsPage;
      'api::home-page.home-page': ApiHomePageHomePage;
      'api::leadership-page.leadership-page': ApiLeadershipPageLeadershipPage;
      'api::page-content.page-content': ApiPageContentPageContent;
      'api::seo-config.seo-config': ApiSeoConfigSeoConfig;
      'api::site-setting.site-setting': ApiSiteSettingSiteSetting;
      'api::student-corner-page.student-corner-page': ApiStudentCornerPageStudentCornerPage;
      'api::syllabus-curriculum.syllabus-curriculum': ApiSyllabusCurriculumSyllabusCurriculum;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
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
