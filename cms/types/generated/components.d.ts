import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAddWorkMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_add_work_medias';
  info: {
    displayName: 'Add Work Media';
  };
  attributes: {};
}

export interface SharedContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_contents';
  info: {
    displayName: 'content';
  };
  attributes: {};
}

export interface SharedFaqContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_contents';
  info: {
    displayName: 'FAQ Content';
  };
  attributes: {
    answer: Schema.Attribute.RichText & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedGridMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_grid_medias';
  info: {
    displayName: 'Grid Media';
    icon: 'file';
  };
  attributes: {
    files: Schema.Attribute.Media<'images' | 'files' | 'videos', true> &
      Schema.Attribute.Required;
  };
}

export interface SharedHowWeWorkMain extends Struct.ComponentSchema {
  collectionName: 'components_shared_how_we_work_mains';
  info: {
    displayName: 'how_we_work_main';
  };
  attributes: {
    is_badge_show: Schema.Attribute.Boolean;
    phase_description: Schema.Attribute.RichText;
    phase_name: Schema.Attribute.String;
    phase_number: Schema.Attribute.String;
  };
}

export interface SharedInformationFaqContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_information_faq_contents';
  info: {
    displayName: 'Information FAQ Content';
  };
  attributes: {
    content: Schema.Attribute.RichText;
    how_we_work_main: Schema.Attribute.Component<
      'shared.how-we-work-main',
      true
    >;
    is_how_we_work: Schema.Attribute.Boolean;
    subtitle: Schema.Attribute.Text;
    subtitle_highlight: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'> &
      Schema.Attribute.Required;
    video_url: Schema.Attribute.Component<'shared.video-url-link', false>;
  };
}

export interface SharedProjectTeam extends Struct.ComponentSchema {
  collectionName: 'components_shared_project_teams';
  info: {
    displayName: 'Project Team';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url_link: Schema.Attribute.String;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    content: Schema.Attribute.Text;
    direction: Schema.Attribute.Enumeration<['left', 'right']>;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSingleMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_single_medias';
  info: {
    displayName: 'Single Media';
    icon: 'file';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedSlotContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_slot_contents';
  info: {
    displayName: 'Program Content';
  };
  attributes: {
    answer: Schema.Attribute.RichText;
    button_identification: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    question: Schema.Attribute.String;
  };
}

export interface SharedTeamsInformationContent extends Struct.ComponentSchema {
  collectionName: 'components_shared_teams_information_contents';
  info: {
    displayName: 'Teams Information Content';
  };
  attributes: {
    about: Schema.Attribute.RichText & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    position: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedVideoUrlLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_video_url_links';
  info: {
    displayName: 'Video Url Link';
  };
  attributes: {
    video_url: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.add-work-media': SharedAddWorkMedia;
      'shared.content': SharedContent;
      'shared.faq-content': SharedFaqContent;
      'shared.grid-media': SharedGridMedia;
      'shared.how-we-work-main': SharedHowWeWorkMain;
      'shared.information-faq-content': SharedInformationFaqContent;
      'shared.media': SharedMedia;
      'shared.project-team': SharedProjectTeam;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.single-media': SharedSingleMedia;
      'shared.slider': SharedSlider;
      'shared.slot-content': SharedSlotContent;
      'shared.teams-information-content': SharedTeamsInformationContent;
      'shared.video-url-link': SharedVideoUrlLink;
    }
  }
}
