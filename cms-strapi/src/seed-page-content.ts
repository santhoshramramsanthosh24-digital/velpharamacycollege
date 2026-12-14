import type { Core } from '@strapi/strapi';
import { resolveMediaId } from './seed-helpers';

type MediaMap = Map<string, number>;

function sec(
  heading: string,
  key: string,
  opts: {
    subtitle?: string;
    title?: string;
    description?: string;
    primary_button_text?: string;
    primary_button_link?: string;
    secondary_button_text?: string;
    secondary_button_link?: string;
    imagePath?: string;
    items?: Array<{
      item_title?: string;
      label?: string;
      subtitle?: string;
      description?: string;
      url?: string;
      badge?: string;
      imagePath?: string;
    }>;
  },
  mediaMap: MediaMap
) {
  return {
    section_heading: heading,
    section_key: key,
    subtitle: opts.subtitle || '',
    title: opts.title || '',
    description: opts.description || '',
    primary_button_text: opts.primary_button_text || '',
    primary_button_link: opts.primary_button_link || '',
    secondary_button_text: opts.secondary_button_text || '',
    secondary_button_link: opts.secondary_button_link || '',
    image: opts.imagePath ? resolveMediaId(mediaMap, opts.imagePath) : null,
    items: (opts.items || []).map((it) => ({
      item_title: it.item_title || '',
      label: it.label || '',
      subtitle: it.subtitle || '',
      description: it.description || '',
      url: it.url || '',
      badge: it.badge || '',
      image: it.imagePath ? resolveMediaId(mediaMap, it.imagePath) : null,
    })),
  };
}

export async function seedStructuredPageContents(
  strapi: Core.Strapi,
  pagesData: Record<string, any>,
  mediaMap: MediaMap
) {
  const h = pagesData.home || {};
  const ab = pagesData.about_us || {};
  const ld = pagesData.leadership || {};
  const cr = pagesData.courses || {};
  const fc = pagesData.facilities || {};
  const fp = pagesData.faculties_page || {};
  const hl = pagesData.highlights || {};
  const sc = pagesData.student_corner || {};
  const ar = pagesData.anti_ragging || {};
  const ct = pagesData.contact_us || {};
  const eq = pagesData.enquiry || {};

  const entries = [
    {
      page_key: 'home',
      title: 'Home Page',
      sections: [
        sec('Hero Section', 'hero', {
          subtitle: h.pill_badge || 'ADMISSIONS OPEN 2027–2028 | PCI Approved | VISTAS University',
          title: `${h.title_main || 'Excellence in'} ${h.title_highlight || 'Pharmaceutical Sciences'}`.trim(),
          description: h.description || '',
          primary_button_text: h.cta_primary_text || 'Apply for Admissions 2027–2028',
          primary_button_link: h.cta_primary_link || '/enquiry',
          secondary_button_text: h.cta_secondary_text || 'Explore Curriculum',
          secondary_button_link: h.cta_secondary_link || '/courses',
          imagePath: h.hero_image || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Pillars of Excellence', 'pillars', {
          subtitle: h.pillars_header?.eyebrow || 'Institutional Excellence & Trust',
          title: h.pillars_header?.title || 'Pillars of Pharmaceutical Eminence',
          description: h.pillars_header?.description || '',
          items: (h.pillars || []).map((p: any) => ({
            item_title: p.title,
            label: p.tag,
            subtitle: p.stat,
            description: p.desc || p.description,
            imagePath: p.image,
          })),
        }, mediaMap),
        sec('Course Spotlight', 'course_spotlight', {
          subtitle: h.course_spotlight?.badge || '',
          title: h.course_spotlight?.title || 'Bachelor of Pharmacy (B.Pharm)',
          description: h.course_spotlight?.description || '',
          primary_button_text: h.course_spotlight?.btn_text || 'View Syllabus',
          primary_button_link: h.course_spotlight?.btn_link || '/courses',
          imagePath: h.course_spotlight?.image || 'assets/images/pharmacy-lab-main.jpg',
        }, mediaMap),
        sec('Research Laboratories', 'research_labs', {
          subtitle: h.research_header?.eyebrow || '',
          title: h.research_header?.title || 'Specialized Research & Practical Labs',
          description: h.research_header?.description || '',
          items: (h.research_labs || []).map((r: any) => ({
            item_title: r.title,
            description: r.desc || r.description,
            imagePath: r.image,
          })),
        }, mediaMap),
        sec('FAQs', 'faqs', {
          title: h.faq_header?.title || 'Frequently Asked Questions',
          subtitle: h.faq_header?.eyebrow || '',
          items: (h.faq_items || []).map((f: any) => ({
            item_title: f.question,
            description: f.answer,
          })),
        }, mediaMap),
      ],
    },
    {
      page_key: 'about_us',
      title: 'About Us',
      sections: [
        sec('Banner', 'banner', {
          title: ab.banner?.title || 'About VEL Pharmacy College',
          subtitle: ab.banner?.subtitle || '',
          imagePath: ab.banner?.image || 'assets/images/campus-main-entrance.jpg',
        }, mediaMap),
        sec('Welcome Section', 'welcome', {
          subtitle: ab.welcome?.subtitle || '',
          title: ab.welcome?.title || '',
          description: [ab.welcome?.paragraph_1, ab.welcome?.paragraph_2, ab.welcome?.paragraph_3].filter(Boolean).join('\n\n'),
        }, mediaMap),
        sec('Career Versatility', 'career_versatility', {
          title: ab.career_versatility?.heading || 'Career Versatility',
          items: (ab.career_versatility?.items || []).map((v: any) => ({
            item_title: v.bold || v.tag || '',
            description: v.text || '',
          })),
        }, mediaMap),
        sec('Vels Legacy', 'legacy', {
          subtitle: ab.legacy?.subtitle || '',
          title: ab.legacy?.title || '',
          description: [ab.legacy?.description, ab.legacy?.p1, ab.legacy?.p2, ab.legacy?.p3].filter(Boolean).join('\n\n'),
          imagePath: ab.legacy?.image || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Vision', 'vision', {
          title: ab.vision?.title || 'Our Vision',
          description: ab.vision?.description || '',
        }, mediaMap),
        sec('Mission', 'mission', {
          title: ab.mission?.title || 'Our Mission',
          description: ab.mission?.description || '',
        }, mediaMap),
        sec('Principal Address', 'principal_address', {
          subtitle: ab.principal_address?.subtitle || '',
          title: ab.principal_address?.title || '',
          description: ab.principal_address?.quote || ab.principal_address?.description || '',
          imagePath: ab.principal_address?.image || 'assets/images/principal-saravanan.jpg',
          items: [
            {
              item_title: ab.principal_address?.name || '',
              label: ab.principal_address?.qualification || '',
              subtitle: ab.principal_address?.designation || '',
              description: ab.principal_address?.department || '',
              badge: ab.principal_address?.experience || '',
            },
          ],
        }, mediaMap),
        sec('Sister Institutions', 'sister_institutions', {
          subtitle: ab.sister_institutions?.subtitle || '',
          title: ab.sister_institutions?.title || 'Sister Institutions',
          description: ab.sister_institutions?.description || '',
          items: (ab.sister_institutions?.list || []).map((s: any) => ({
            item_title: s.name || '',
            label: s.sno || '',
            subtitle: s.location || '',
            url: s.url || '',
          })),
        }, mediaMap),
        sec('VISTAS Constituent Schools', 'vistas_schools', {
          title: 'VISTAS Constituent Schools',
          items: (ab.sister_institutions?.vistas_schools || []).map((vs: any) => ({
            item_title: vs.name || '',
            label: vs.sno || '',
            subtitle: vs.location || '',
            url: vs.url || '',
          })),
        }, mediaMap),
        sec('CTA Banner', 'cta_banner', {
          title: ab.cta_banner?.title || '',
          subtitle: ab.cta_banner?.subtitle || '',
          primary_button_text: ab.cta_banner?.btn1_text || '',
          primary_button_link: ab.cta_banner?.btn1_link || '',
          secondary_button_text: ab.cta_banner?.btn2_text || '',
          secondary_button_link: ab.cta_banner?.btn2_link || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'leadership',
      title: 'Leadership',
      sections: [
        sec('Banner', 'banner', {
          title: ld.banner?.title || 'Leadership & Governance',
          subtitle: ld.banner?.subtitle || '',
          imagePath: ld.banner?.image || 'assets/images/chairman-ishari-ganesh.jpg',
        }, mediaMap),
        sec('Section Header', 'section_header', {
          subtitle: ld.section_header?.subtitle || '',
          title: ld.section_header?.title || '',
          description: ld.section_header?.description || '',
        }, mediaMap),
        sec('Leadership Profiles', 'leaders', {
          title: 'Academic & Trust Leadership',
          items: (ld.leaders || []).map((l: any) => ({
            item_title: l.name || '',
            label: l.tag || '',
            subtitle: l.title || '',
            description: l.quote || '',
            badge: Array.isArray(l.badges) ? l.badges.join(', ') : '',
            imagePath: l.image || '',
          })),
        }, mediaMap),
        sec('Governance Philosophy', 'governance_philosophy', {
          subtitle: ld.governance_philosophy?.subtitle || '',
          title: ld.governance_philosophy?.title || '',
          description: ld.governance_philosophy?.description || '',
          items: (ld.governance_philosophy?.cards || []).map((c: any) => ({
            item_title: c.title || '',
            description: c.desc || '',
          })),
        }, mediaMap),
        sec('CTA Banner', 'cta_banner', {
          title: ld.cta_banner?.title || '',
          subtitle: ld.cta_banner?.subtitle || '',
          primary_button_text: ld.cta_banner?.btn1_text || '',
          primary_button_link: ld.cta_banner?.btn1_link || '',
          secondary_button_text: ld.cta_banner?.btn2_text || '',
          secondary_button_link: ld.cta_banner?.btn2_link || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'courses',
      title: 'Courses & Syllabus',
      sections: [
        sec('Banner', 'banner', {
          subtitle: cr.banner?.badge || '',
          title: cr.banner?.title || 'Bachelor of Pharmacy (B.Pharm)',
          description: cr.banner?.subtitle || '',
          imagePath: cr.banner?.image || 'assets/images/pharmacy-lab-main.jpg',
        }, mediaMap),
        sec('Program Highlights', 'highlights', {
          title: 'Key Program Highlights',
          items: [
            { item_title: 'Level', description: cr.highlights?.level || 'Undergraduate (UG)' },
            { item_title: 'Duration', description: cr.highlights?.duration || '4 Years (8 Semesters)' },
            { item_title: 'Credits', description: cr.highlights?.credits || '193 Credits (CBCS)' },
            { item_title: 'Approval', description: cr.highlights?.approval || 'PCI, New Delhi' },
            { item_title: 'Curriculum', description: cr.highlights?.curriculum || 'NEP 2020 Aligned' },
            { item_title: 'Medium', description: cr.highlights?.medium || 'English' },
          ],
        }, mediaMap),
        sec('Program Overview', 'overview', {
          subtitle: cr.overview?.subtitle || '',
          title: cr.overview?.title || '',
          description: [cr.overview?.desc_p1, cr.overview?.desc_p2].filter(Boolean).join('\n\n'),
          imagePath: cr.overview?.image || 'assets/images/campus-main-entrance.jpg',
        }, mediaMap),
        sec('Proposed Courses', 'proposed_courses', {
          title: 'Proposed & Upcoming Programs',
          items: (cr.proposed_courses || []).map((pc: any) => ({
            item_title: pc.title || '',
            label: pc.tag || '',
            subtitle: pc.duration || '',
            description: pc.description || '',
            badge: pc.badge || '',
          })),
        }, mediaMap),
        sec('Eligibility Criteria', 'eligibility', {
          subtitle: cr.eligibility?.subtitle || '',
          title: cr.eligibility?.title || 'Eligibility Criteria',
          description: cr.eligibility?.hsc_requirement || '',
          items: [
            { item_title: 'HSC / 10+2 Requirement', description: cr.eligibility?.hsc_requirement || '' },
            { item_title: 'Lateral Entry (D.Pharm)', description: cr.eligibility?.lateral_entry || '' },
          ],
        }, mediaMap),
        sec('CTA Banner', 'cta_banner', {
          title: cr.cta_banner?.title || '',
          subtitle: cr.cta_banner?.subtitle || '',
          primary_button_text: cr.cta_banner?.btn1_text || '',
          primary_button_link: cr.cta_banner?.btn1_link || '',
          secondary_button_text: cr.cta_banner?.btn2_text || '',
          secondary_button_link: cr.cta_banner?.btn2_link || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'facilities',
      title: 'Facilities',
      sections: [
        sec('Banner', 'banner', {
          title: fc.banner?.title || 'Campus Infrastructure & Facilities',
          subtitle: fc.banner?.subtitle || '',
          imagePath: fc.banner?.image || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Overview & Teaching Hospital', 'overview', {
          subtitle: fc.overview?.subtitle || '',
          title: fc.overview?.title || '',
          description: [fc.overview?.description_1, fc.overview?.description_2].filter(Boolean).join('\n\n'),
          imagePath: fc.overview?.campus_front_img || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Campus Amenities', 'amenities', {
          subtitle: fc.amenities_header?.subtitle || '',
          title: fc.amenities_header?.title || 'Campus Amenities',
          description: fc.amenities_header?.description || '',
          items: (fc.amenities || []).map((a: any) => ({
            item_title: a.title || '',
            description: a.desc || '',
            imagePath: a.image || '',
          })),
        }, mediaMap),
        sec('Specialized Laboratories', 'specialized_labs', {
          title: 'Specialized Pharmacy Laboratories',
          items: (fc.specialized_labs || []).map((l: any) => ({
            item_title: l.title || '',
            description: l.description || l.desc || '',
            imagePath: l.image || '',
          })),
        }, mediaMap),
        sec('Placements & Career Support', 'placements', {
          subtitle: fc.placements?.badge || '',
          title: fc.placements?.title || '',
          description: [fc.placements?.description_1, fc.placements?.description_2].filter(Boolean).join('\n\n'),
          primary_button_text: fc.placements?.btn_text || '',
          primary_button_link: fc.placements?.btn_link || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'faculties_page',
      title: 'Faculties Page',
      sections: [
        sec('Banner', 'banner', {
          subtitle: fp.banner?.badge || 'PCI Approved Cadre',
          title: fp.banner?.title || 'Faculty Directory & Academic Mentors',
          description: fp.banner?.subtitle || '',
          imagePath: fp.banner?.image || 'assets/images/Group_pic.jpg',
        }, mediaMap),
        sec('Intro Section', 'intro', {
          subtitle: fp.intro?.subtitle || 'Mentors Who Inspire',
          title: fp.intro?.title || 'Experienced Faculty Dedicated to Student Success',
          description: fp.intro?.description || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'highlights',
      title: 'Highlights & Circulars',
      sections: [
        sec('Banner', 'banner', {
          title: hl.banner?.title || 'Institutional Highlights & Official Circulars',
          subtitle: hl.banner?.subtitle || '',
          imagePath: hl.banner?.image || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Intro Section', 'intro', {
          title: hl.intro?.title || 'Notices, Accreditations & Academic Developments',
          subtitle: hl.intro?.subtitle || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'student_corner',
      title: 'Student Corner',
      sections: [
        sec('Banner', 'banner', {
          title: sc.banner?.title || 'Student Corner & Campus Life',
          subtitle: sc.banner?.subtitle || '',
          imagePath: sc.banner?.image || 'assets/images/seminar-hall.jpg',
        }, mediaMap),
      ],
    },
    {
      page_key: 'anti_ragging',
      title: 'Anti-Ragging Policy',
      sections: [
        sec('Banner', 'banner', {
          title: ar.banner?.title || 'Anti-Ragging Policy & Vigilance Cell',
          subtitle: ar.banner?.subtitle || '',
          imagePath: ar.banner?.image || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Helpline Details', 'helpline', {
          title: '24/7 Helpline Contacts',
          items: [
            { item_title: 'National Toll-Free', description: ar.helpline?.national_tollfree || '1800-180-5522' },
            { item_title: 'National Portal', description: ar.helpline?.national_portal || 'www.antiragging.in' },
            { item_title: 'Campus Cell', description: ar.helpline?.campus_cell || '' },
          ],
        }, mediaMap),
        sec('Zero-Tolerance Policy', 'policy', {
          subtitle: ar.policy?.subtitle || '',
          title: ar.policy?.title || '',
          description: [ar.policy?.quote, ar.policy?.p1, ar.policy?.p2].filter(Boolean).join('\n\n'),
        }, mediaMap),
        sec('Protection Cells', 'cells', {
          title: 'Campus Protection Cells',
          items: (ar.cells || []).map((c: any) => ({
            item_title: c.title || '',
            label: c.badge || '',
            description: c.desc || '',
            url: c.doc_link || '',
          })),
        }, mediaMap),
        sec('Report Section', 'report_section', {
          subtitle: ar.report_section?.subtitle || '',
          title: ar.report_section?.title || '',
          description: ar.report_section?.description || '',
        }, mediaMap),
      ],
    },
    {
      page_key: 'contact_us',
      title: 'Contact Us',
      sections: [
        sec('Banner', 'banner', {
          title: ct.banner?.title || 'Contact Us',
          subtitle: ct.banner?.subtitle || '',
          imagePath: ct.banner?.image || 'assets/images/campus-front.jpg',
        }, mediaMap),
        sec('Contact Cards', 'contact_cards', {
          subtitle: ct.section_header?.subtitle || '',
          title: ct.section_header?.title || '',
          description: ct.section_header?.description || '',
          items: [
            {
              item_title: ct.address_card?.title || 'Campus Address',
              subtitle: ct.address_card?.institution || '',
              description: ct.address_card?.address || '',
              badge: ct.address_card?.badge || '',
            },
            {
              item_title: ct.phone_card?.title || 'Phone',
              subtitle: ct.phone_card?.phone || '',
              description: ct.phone_card?.hours || '',
              badge: ct.phone_card?.badge || '',
            },
            {
              item_title: ct.email_card?.title || 'Email & Website',
              subtitle: ct.email_card?.website || '',
              badge: ct.email_card?.badge || '',
            },
            {
              item_title: ct.hours_card?.title || 'Office Hours',
              subtitle: ct.hours_card?.weekday || '',
              description: `${ct.hours_card?.saturday || ''} | ${ct.hours_card?.sunday || ''}`,
              badge: ct.hours_card?.badge || '',
            },
          ],
        }, mediaMap),
        sec('Map & Directions', 'map', {
          title: ct.map?.title || '',
          subtitle: ct.map?.subtitle || '',
          description: ct.map?.gps || '',
          primary_button_text: 'Get Directions',
          primary_button_link: ct.map?.direction_link || '',
        }, mediaMap),
        sec('Commute & Connectivity', 'commute', {
          subtitle: ct.commute?.subtitle || '',
          title: ct.commute?.title || '',
          description: ct.commute?.description || '',
          items: (ct.commute?.cards || []).map((cc: any) => ({
            item_title: cc.title || '',
            description: cc.desc || '',
            badge: cc.chip || '',
          })),
        }, mediaMap),
      ],
    },
    {
      page_key: 'enquiry',
      title: 'Admission Enquiry',
      sections: [
        sec('Banner', 'banner', {
          title: eq.banner?.title || 'Admission Enquiry Form 2027–2028',
          subtitle: eq.banner?.subtitle || '',
          imagePath: eq.banner?.image || 'assets/images/pharmacy-lab-main.jpg',
        }, mediaMap),
        sec('Intro & Helpdesk', 'intro', {
          subtitle: eq.intro?.badge_pill || '',
          title: eq.intro?.title || '',
          description: eq.intro?.description || '',
        }, mediaMap),
        sec('Why Apply', 'why_apply', {
          title: eq.why_apply?.title || 'Why Choose VEL Pharmacy College?',
          items: (eq.why_apply?.items || []).map((w: any) => ({
            item_title: w.title || w.bold || '',
            description: w.desc || w.text || '',
          })),
        }, mediaMap),
      ],
    },
  ];

  for (const entry of entries) {
    const existing: any = await strapi.documents('api::page-content.page-content').findFirst({
      filters: { page_key: entry.page_key },
      populate: ['sections'],
    });
    if (!existing) {
      await strapi.documents('api::page-content.page-content').create({ data: entry as any });
      strapi.log.info(`Seeded heading-wise page-content: ${entry.page_key}`);
    } else if (!Array.isArray(existing.sections) || existing.sections.length === 0) {
      await strapi.documents('api::page-content.page-content').update({
        documentId: existing.documentId,
        data: { title: entry.title, sections: entry.sections } as any,
      });
      strapi.log.info(`Updated page-content with heading-wise sections: ${entry.page_key}`);
    }
  }
}
