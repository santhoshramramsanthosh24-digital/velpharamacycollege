import type { Schema, Struct } from '@strapi/strapi';

export interface VpcAmenityCard extends Struct.ComponentSchema {
  collectionName: 'components_vpc_amenity_cards';
  info: {
    displayName: 'Amenity / Lab Card';
    icon: 'apps';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.String;
    image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcCommuteCard extends Struct.ComponentSchema {
  collectionName: 'components_vpc_commute_cards';
  info: {
    displayName: 'Commute Card';
    icon: 'car';
  };
  attributes: {
    chip: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcDiscussionThread extends Struct.ComponentSchema {
  collectionName: 'components_vpc_discussion_threads';
  info: {
    displayName: 'Discussion Thread';
    icon: 'discuss';
  };
  attributes: {
    answers_count: Schema.Attribute.String;
    excerpt: Schema.Attribute.Text;
    status_label: Schema.Attribute.String;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    verified_by: Schema.Attribute.String;
  };
}

export interface VpcFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_vpc_faq_items';
  info: {
    displayName: 'FAQ Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    category: Schema.Attribute.String;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_vpc_gallery_items';
  info: {
    displayName: 'Gallery Item';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.String;
    image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface VpcLeaderCard extends Struct.ComponentSchema {
  collectionName: 'components_vpc_leader_cards';
  info: {
    displayName: 'Leader Profile';
    icon: 'user';
  };
  attributes: {
    badges_csv: Schema.Attribute.String;
    image: Schema.Attribute.String;
    image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface VpcLiveEvent extends Struct.ComponentSchema {
  collectionName: 'components_vpc_live_events';
  info: {
    displayName: 'Live Event / Webinar';
    icon: 'calendar';
  };
  attributes: {
    badge: Schema.Attribute.String;
    btn_link: Schema.Attribute.String;
    btn_text: Schema.Attribute.String;
    day: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    month_year: Schema.Attribute.String;
    platform_or_participants: Schema.Attribute.String;
    speaker_or_venue: Schema.Attribute.String;
    time: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcPageSection extends Struct.ComponentSchema {
  collectionName: 'components_vpc_page_sections';
  info: {
    description: 'Heading-wise editable section for a page';
    displayName: 'Page Section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    items: Schema.Attribute.Component<'vpc.section-item', true>;
    primary_button_link: Schema.Attribute.String;
    primary_button_text: Schema.Attribute.String;
    secondary_button_link: Schema.Attribute.String;
    secondary_button_text: Schema.Attribute.String;
    section_heading: Schema.Attribute.String;
    section_key: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface VpcPillarCard extends Struct.ComponentSchema {
  collectionName: 'components_vpc_pillar_cards';
  info: {
    displayName: 'Pillar Card';
    icon: 'star';
  };
  attributes: {
    bullet_1: Schema.Attribute.String;
    bullet_2: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.String;
    image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    stat_num: Schema.Attribute.String;
    stat_txt: Schema.Attribute.String;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcProposedCourse extends Struct.ComponentSchema {
  collectionName: 'components_vpc_proposed_courses';
  info: {
    displayName: 'Proposed Course';
    icon: 'graduationCap';
  };
  attributes: {
    category: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    duration: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcProtectionCell extends Struct.ComponentSchema {
  collectionName: 'components_vpc_protection_cells';
  info: {
    displayName: 'Statutory Protection Cell';
    icon: 'shield';
  };
  attributes: {
    badge: Schema.Attribute.String;
    color: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    doc_link: Schema.Attribute.String;
    doc_pdf: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcResearchLab extends Struct.ComponentSchema {
  collectionName: 'components_vpc_research_labs';
  info: {
    displayName: 'Research Lab Card';
    icon: 'flask';
  };
  attributes: {
    badge: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    footer_left: Schema.Attribute.String;
    footer_right: Schema.Attribute.String;
    image: Schema.Attribute.String;
    image_media: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    spec_1_label: Schema.Attribute.String;
    spec_1_text: Schema.Attribute.Text;
    spec_2_label: Schema.Attribute.String;
    spec_2_text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcSectionItem extends Struct.ComponentSchema {
  collectionName: 'components_vpc_section_items';
  info: {
    description: 'Structured item inside a page section (no raw JSON)';
    displayName: 'Section Item';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    item_title: Schema.Attribute.String;
    label: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface VpcSemesterOutline extends Struct.ComponentSchema {
  collectionName: 'components_vpc_semester_outlines';
  info: {
    displayName: 'Semester Outline';
    icon: 'book';
  };
  attributes: {
    practical_focus: Schema.Attribute.Text;
    semester_label: Schema.Attribute.String & Schema.Attribute.Required;
    semester_number: Schema.Attribute.Integer & Schema.Attribute.Required;
    theory_subjects: Schema.Attribute.Text;
    total_credits: Schema.Attribute.Integer & Schema.Attribute.Required;
  };
}

export interface VpcSisterInstitution extends Struct.ComponentSchema {
  collectionName: 'components_vpc_sister_institutions';
  info: {
    displayName: 'Sister Institution';
    icon: 'globe';
  };
  attributes: {
    location: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    sno: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface VpcSportsFacility extends Struct.ComponentSchema {
  collectionName: 'components_vpc_sports_facilities';
  info: {
    displayName: 'Sports Facility';
    icon: 'award';
  };
  attributes: {
    category: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    highlight_label: Schema.Attribute.String;
    highlight_text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcStudentClub extends Struct.ComponentSchema {
  collectionName: 'components_vpc_student_clubs';
  info: {
    displayName: 'Student Club';
    icon: 'users';
  };
  attributes: {
    description: Schema.Attribute.Text;
    key_activity: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcTagText extends Struct.ComponentSchema {
  collectionName: 'components_vpc_tag_texts';
  info: {
    displayName: 'Tag & Text Item';
    icon: 'bulletList';
  };
  attributes: {
    tag: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface VpcTextLine extends Struct.ComponentSchema {
  collectionName: 'components_vpc_text_lines';
  info: {
    displayName: 'Text Line';
    icon: 'feather';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface VpcTitleDescCard extends Struct.ComponentSchema {
  collectionName: 'components_vpc_title_desc_cards';
  info: {
    displayName: 'Title & Description Card';
    icon: 'layer';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface VpcVistasSchool extends Struct.ComponentSchema {
  collectionName: 'components_vpc_vistas_schools';
  info: {
    displayName: 'VISTAS School';
    icon: 'book';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'vpc.amenity-card': VpcAmenityCard;
      'vpc.commute-card': VpcCommuteCard;
      'vpc.discussion-thread': VpcDiscussionThread;
      'vpc.faq-item': VpcFaqItem;
      'vpc.gallery-item': VpcGalleryItem;
      'vpc.leader-card': VpcLeaderCard;
      'vpc.live-event': VpcLiveEvent;
      'vpc.page-section': VpcPageSection;
      'vpc.pillar-card': VpcPillarCard;
      'vpc.proposed-course': VpcProposedCourse;
      'vpc.protection-cell': VpcProtectionCell;
      'vpc.research-lab': VpcResearchLab;
      'vpc.section-item': VpcSectionItem;
      'vpc.semester-outline': VpcSemesterOutline;
      'vpc.sister-institution': VpcSisterInstitution;
      'vpc.sports-facility': VpcSportsFacility;
      'vpc.student-club': VpcStudentClub;
      'vpc.tag-text': VpcTagText;
      'vpc.text-line': VpcTextLine;
      'vpc.title-desc-card': VpcTitleDescCard;
      'vpc.vistas-school': VpcVistasSchool;
    }
  }
}
