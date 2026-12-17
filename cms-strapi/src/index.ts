import fs from 'node:fs';
import path from 'node:path';
import type { Core } from '@strapi/strapi';
import { resolveMediaId, syncAssetsToMediaLibrary } from './seed-helpers';
import { seedStructuredPageContents } from './seed-page-content';
import { runSyncToFrontend, scheduleSyncToFrontend } from './sync-to-frontend';

async function ensurePublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) return;

  const desiredActions = [
    'api::site-setting.site-setting.find',
    'api::home-page.home-page.find',
    'api::about-page.about-page.find',
    'api::leadership-page.leadership-page.find',
    'api::courses-page.courses-page.find',
    'api::facilities-page.facilities-page.find',
    'api::anti-ragging-page.anti-ragging-page.find',
    'api::contact-page.contact-page.find',
    'api::enquiry-page.enquiry-page.find',
    'api::faculties-page.faculties-page.find',
    'api::highlights-page.highlights-page.find',
    'api::student-corner-page.student-corner-page.find',
    'api::seo-config.seo-config.find',
    'api::syllabus-curriculum.syllabus-curriculum.find',
    'api::page-content.page-content.find',
    'api::page-content.page-content.findOne',
    'api::faculty.faculty.find',
    'api::faculty.faculty.findOne',
    'api::event.event.find',
    'api::event.event.findOne',
    'api::highlight.highlight.find',
    'api::highlight.highlight.findOne',
  ];

  // Revoke direct unauthenticated write access to enquiries & grievances (must go through Astro SSR + API Token)
  const restrictedActions = [
    'api::enquiry.enquiry.create',
    'api::enquiry.enquiry.find',
    'api::enquiry.enquiry.findOne',
    'api::grievance.grievance.create',
    'api::grievance.grievance.find',
    'api::grievance.grievance.findOne',
  ];

  const existing = await strapi.db
    .query('plugin::users-permissions.permission')
    .findMany({ where: { role: publicRole.id } });

  const existingSet = new Set(existing.map((p: any) => p.action));

  for (const p of existing) {
    if (restrictedActions.includes(p.action)) {
      await strapi.db.query('plugin::users-permissions.permission').delete({ where: { id: p.id } });
    }
  }

  for (const action of desiredActions) {
    if (!existingSet.has(action)) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: publicRole.id },
      });
    }
  }
}

async function ensureAstroApiToken(strapi: Core.Strapi) {
  const rawToken = process.env.BOOTSTRAP_ASTRO_API_TOKEN || '';
  if (!rawToken) return;

  const apiTokenService = strapi.service('admin::api-token');
  if (!apiTokenService) return;

  const hashed = apiTokenService.hash(rawToken);
  const existing = await strapi.db.query('admin::api-token').findOne({
    where: { name: 'vpc-astro-ssr-token' },
  });

  if (!existing) {
    await strapi.db.query('admin::api-token').create({
      data: {
        name: 'vpc-astro-ssr-token',
        description: 'Scoped server-to-server token for Astro SSR & PQC form intake',
        type: 'full-access',
        accessKey: hashed,
        lifespan: null,
      },
    });
    strapi.log.info('Provisioned vpc-astro-ssr-token for Astro SSR');
  } else if (existing.accessKey !== hashed) {
    await strapi.db.query('admin::api-token').update({
      where: { id: existing.id },
      data: { accessKey: hashed },
    });
    strapi.log.info('Updated vpc-astro-ssr-token hash after secret rotation');
  }
}

async function seedAll(strapi: Core.Strapi) {
  const mediaMap = await syncAssetsToMediaLibrary(strapi);
  const seedDir = path.join(process.cwd(), 'seed-data');
  if (!fs.existsSync(seedDir)) return;

  const pagesPath = path.join(seedDir, 'pages_content.json');
  const facultiesPath = path.join(seedDir, 'faculties.json');
  const seoPath = path.join(seedDir, 'seo_geo_aeo.json');
  const syllabusPath = path.join(seedDir, 'syllabus_nep2020.json');

  if (fs.existsSync(pagesPath)) {
    const pagesData = JSON.parse(fs.readFileSync(pagesPath, 'utf8'));
    const gs = pagesData.general_settings || {};
    const gc = pagesData.general_contact || {};
    const hp = pagesData.home_page || {};

    // 1. Site Setting (attach media)
    const ssDoc: any = await strapi.documents('api::site-setting.site-setting').findFirst({
      populate: ['logo_media', 'preloader_video_media', 'footer_logo_media', 'favicon_media'],
    });
    const logoPath = gs.logo_image || 'assets/images/VPC NEW LOGO.png';
    const preloaderPath = gs.preloader_video || 'assets/videos/vel-pharmacy-logo-animation.mp4';
    if (ssDoc && (!ssDoc.logo_media || !ssDoc.footer_logo_media || !ssDoc.favicon_media)) {
      await strapi.documents('api::site-setting.site-setting').update({
        documentId: ssDoc.documentId,
        data: {
          logo_media: ssDoc.logo_media?.id || resolveMediaId(mediaMap, logoPath),
          preloader_video_media: ssDoc.preloader_video_media?.id || resolveMediaId(mediaMap, preloaderPath),
          footer_logo_media: ssDoc.footer_logo_media?.id || resolveMediaId(mediaMap, 'assets/images/VPC NEW LOGO.jpeg'),
          favicon_media: ssDoc.favicon_media?.id || resolveMediaId(mediaMap, 'assets/images/logo-icon.png'),
        },
      });
    }

    // 2. Home Page (attach media)
    const homeDoc: any = await strapi.documents('api::home-page.home-page').findFirst({
      populate: ['hero_image_media', 'hero_emblem_media', 'pillars', 'research_labs'],
    });
    if (homeDoc && (!homeDoc.hero_image_media || !homeDoc.hero_emblem_media)) {
      await strapi.documents('api::home-page.home-page').update({
        documentId: homeDoc.documentId,
        data: {
          hero_image_media: homeDoc.hero_image_media?.id || resolveMediaId(mediaMap, homeDoc.hero_image || 'assets/images/campus-front.jpg'),
          hero_video_media: resolveMediaId(mediaMap, homeDoc.video_mp4 || 'assets/videos/vmch-campus-hero.mp4'),
          course_spotlight_image_media: resolveMediaId(mediaMap, homeDoc.course_spotlight_image || 'assets/images/pharmacy-lab-main.jpg'),
          hero_emblem_media: homeDoc.hero_emblem_media?.id || resolveMediaId(mediaMap, 'assets/images/college-logo-circle.png'),
          pillars: (homeDoc.pillars || []).map((p: any) => ({
            tag: p.tag,
            stat_num: p.stat_num,
            stat_txt: p.stat_txt,
            title: p.title,
            desc: p.desc,
            image: p.image,
            bullet_1: p.bullet_1,
            bullet_2: p.bullet_2,
            image_media: resolveMediaId(mediaMap, p.image),
          })),
          research_labs: (homeDoc.research_labs || []).map((r: any) => ({
            badge: r.badge,
            title: r.title,
            desc: r.desc,
            image: r.image,
            spec_1_label: r.spec_1_label,
            spec_1_text: r.spec_1_text,
            spec_2_label: r.spec_2_label,
            spec_2_text: r.spec_2_text,
            footer_left: r.footer_left,
            footer_right: r.footer_right,
            image_media: resolveMediaId(mediaMap, r.image),
          })),
        },
      });
    }

    // 3. Student Corner Page (attach media)
    const scDoc: any = await strapi.documents('api::student-corner-page.student-corner-page').findFirst({ populate: ['banner_image_media', 'gallery_items'] });
    if (scDoc && !scDoc.banner_image_media) {
      await strapi.documents('api::student-corner-page.student-corner-page').update({
        documentId: scDoc.documentId,
        data: {
          banner_image_media: resolveMediaId(mediaMap, scDoc.banner_image || 'assets/images/sports-ground.jpg'),
          gallery_items: (scDoc.gallery_items || []).map((g: any) => ({
            image: g.image,
            caption: g.caption,
            image_media: resolveMediaId(mediaMap, g.image),
          })),
        },
      });
    }

    // 4. About Us Page
    const ab = pagesData.about_us || {};
    const existingAbout = await strapi.documents('api::about-page.about-page').findFirst();
    if (!existingAbout) {
      await strapi.documents('api::about-page.about-page').create({
        data: {
          banner_title: ab.banner?.title || 'About VEL Pharmacy College Manjankaranai',
          banner_subtitle: ab.banner?.subtitle || '',
          banner_image: ab.banner?.image || 'assets/images/campus-front.jpg',
          banner_image_media: resolveMediaId(mediaMap, ab.banner?.image || 'assets/images/campus-front.jpg'),
          welcome_subtitle: ab.welcome?.subtitle || '',
          welcome_title: ab.welcome?.title || '',
          welcome_paragraph_1: ab.welcome?.paragraph_1 || '',
          welcome_paragraph_2: ab.welcome?.paragraph_2 || '',
          welcome_paragraph_3: ab.welcome?.paragraph_3 || '',
          versatility_heading: ab.career_versatility?.heading || 'Career Versatility',
          versatility_items: (ab.career_versatility?.items || []).map((i: any) => ({ tag: i.tag || '', text: i.text || '' })),
          legacy_subtitle: ab.legacy?.subtitle || '',
          legacy_title: ab.legacy?.title || '',
          legacy_description: ab.legacy?.description || '',
          legacy_image: ab.legacy?.image || 'assets/images/campus-front.jpg',
          legacy_image_media: resolveMediaId(mediaMap, ab.legacy?.image || 'assets/images/campus-front.jpg'),
          legacy_card_heading: ab.legacy?.card_heading || '',
          legacy_p1: ab.legacy?.p1 || '',
          legacy_p2: ab.legacy?.p2 || '',
          legacy_p3: ab.legacy?.p3 || '',
          vision_title: ab.vision?.title || 'Our Vision',
          vision_description: ab.vision?.description || '',
          mission_title: ab.mission?.title || 'Our Mission',
          mission_description: ab.mission?.description || '',
          principal_subtitle: ab.principal_address?.subtitle || '',
          principal_title: ab.principal_address?.title || '',
          principal_description: ab.principal_address?.description || '',
          principal_image: ab.principal_address?.image || 'assets/images/Faculty/Dr. G. Saravanan.jpg',
          principal_image_media: resolveMediaId(mediaMap, ab.principal_address?.image || 'assets/images/Faculty/Dr. G. Saravanan.jpg'),
          principal_name: ab.principal_address?.name || '',
          principal_qualification: ab.principal_address?.qualification || '',
          principal_designation: ab.principal_address?.designation || '',
          principal_department: ab.principal_address?.department || '',
          principal_experience: ab.principal_address?.experience || '',
          principal_quote: ab.principal_address?.quote || '',
          sisters_subtitle: ab.sister_institutions?.subtitle || '',
          sisters_title: ab.sister_institutions?.title || '',
          sisters_description: ab.sister_institutions?.description || '',
          sister_institutions: (ab.sister_institutions?.list || []).map((s: any) => ({
            sno: s.sno || '',
            name: s.name || '',
            location: s.location || '',
            url: s.url || '',
          })),
          vistas_schools: (ab.sister_institutions?.vistas_schools || []).map((sch: any) => ({
            name: sch.name || '',
            url: sch.url || '',
          })),
          cta_title: ab.cta_banner?.title || '',
          cta_subtitle: ab.cta_banner?.subtitle || '',
          cta_btn1_text: ab.cta_banner?.btn1_text || '',
          cta_btn1_link: ab.cta_banner?.btn1_link || '/enquiry',
          cta_btn2_text: ab.cta_banner?.btn2_text || '',
          cta_btn2_link: ab.cta_banner?.btn2_link || '/courses',
        },
      });
      strapi.log.info('Seeded structured about-page');
    }

    // 5. Leadership Page
    const ld = pagesData.leadership || {};
    const existingLead = await strapi.documents('api::leadership-page.leadership-page').findFirst();
    if (!existingLead) {
      await strapi.documents('api::leadership-page.leadership-page').create({
        data: {
          banner_title: ld.banner?.title || 'Leadership & Governance',
          banner_subtitle: ld.banner?.subtitle || '',
          banner_image: ld.banner?.image || 'assets/images/Group_pic.jpg',
          banner_image_media: resolveMediaId(mediaMap, ld.banner?.image || 'assets/images/Group_pic.jpg'),
          header_subtitle: ld.section_header?.subtitle || '',
          header_title: ld.section_header?.title || '',
          header_description: ld.section_header?.description || '',
          leaders: (ld.leaders || []).map((l: any) => ({
            tag: l.tag || '',
            name: l.name || '',
            title: l.title || '',
            quote: l.quote || '',
            image: l.image || '',
            image_media: resolveMediaId(mediaMap, l.image),
            badges_csv: Array.isArray(l.badges) ? l.badges.join(', ') : '',
          })),
          gov_subtitle: ld.governance_philosophy?.subtitle || '',
          gov_title: ld.governance_philosophy?.title || '',
          gov_description: ld.governance_philosophy?.description || '',
          gov_cards: (ld.governance_philosophy?.cards || []).map((c: any) => ({
            title: c.title || '',
            desc: c.desc || '',
          })),
          cta_title: ld.cta_banner?.title || '',
          cta_subtitle: ld.cta_banner?.subtitle || '',
          cta_btn1_text: ld.cta_banner?.btn1_text || '',
          cta_btn1_link: ld.cta_banner?.btn1_link || '/enquiry',
          cta_btn2_text: ld.cta_banner?.btn2_text || '',
          cta_btn2_link: ld.cta_banner?.btn2_link || '/contact-us',
        },
      });
      strapi.log.info('Seeded structured leadership-page');
    }

    // 6. Courses Page
    const cr = pagesData.courses || {};
    const existingCourses: any = await strapi.documents('api::courses-page.courses-page').findFirst({
      populate: ['semester_outline', 'cta_collage_images'],
    });
    const collageIds = [
      'assets/images/campus-main-entrance.jpg',
      'assets/images/pharmacy-lab-main.jpg',
      'assets/images/hospital-facility.jpg',
      'assets/images/research-lab-modern.jpg',
      'assets/images/computer-lab.jpg',
      'assets/images/library-main.jpg',
      'assets/images/lecture-hall.jpg',
      'assets/images/analysis-lab.jpg',
      'assets/images/machine-room.jpg',
      'assets/images/instrumentation-lab.jpg',
      'assets/images/pharmacognosy-lab.jpg',
      'assets/images/seminar-hall.jpg',
    ]
      .map((p) => resolveMediaId(mediaMap, p))
      .filter((id): id is number => Boolean(id));
    const syllabusRawForCourses = fs.existsSync(syllabusPath) ? JSON.parse(fs.readFileSync(syllabusPath, 'utf8')) : {};
    const semObj = syllabusRawForCourses.semesters || {};
    const semesterOutlineItems = Object.values(semObj)
      .sort((a: any, b: any) => Number(a?.number || 0) - Number(b?.number || 0))
      .map((sem: any) => {
        const theoryList: string[] = [];
        const practicalList: string[] = [];
        for (const cItem of sem.courses || []) {
          const label = `${cItem.code || ''} ${cItem.title || ''}`.trim();
          if (cItem.type === 'Theory') theoryList.push(label);
          else practicalList.push(label);
        }
        return {
          semester_number: Number(sem.number || 0),
          semester_label: `Semester ${sem.roman || sem.number || ''}`,
          total_credits: Number(sem.total_credits || 0),
          theory_subjects: theoryList.join(', '),
          practical_focus: practicalList.join(', '),
        };
      });

    if (!existingCourses) {
      await strapi.documents('api::courses-page.courses-page').create({
        data: {
          banner_badge: cr.banner?.badge || 'PCI NEP 2020 Regulation (2026 Curriculum)',
          banner_title: cr.banner?.title || 'Bachelor of Pharmacy (B.Pharm)',
          banner_subtitle: cr.banner?.subtitle || '',
          banner_image: cr.banner?.image || 'assets/images/pharmacy-lab-main.jpg',
          banner_image_media: resolveMediaId(mediaMap, cr.banner?.image || 'assets/images/pharmacy-lab-main.jpg'),
          syllabus_pdf: resolveMediaId(mediaMap, 'assets/docs/B.Pharm_Syllabus_2026_NEP2020.pdf'),
          highlight_level: cr.highlights?.level || 'Undergraduate (UG)',
          highlight_duration: cr.highlights?.duration || '4 Years (8 Semesters)',
          highlight_credits: cr.highlights?.credits || '193 Credits (CBCS)',
          highlight_approval: cr.highlights?.approval || 'PCI, New Delhi',
          highlight_curriculum: cr.highlights?.curriculum || 'NEP 2020 Aligned',
          highlight_medium: cr.highlights?.medium || 'English',
          overview_subtitle: cr.overview?.subtitle || '',
          overview_title: cr.overview?.title || '',
          overview_desc_p1: cr.overview?.desc_p1 || '',
          overview_desc_p2: cr.overview?.desc_p2 || '',
          overview_image: cr.overview?.image || 'assets/images/pharmacy-lab-main.jpg',
          overview_image_media: resolveMediaId(mediaMap, cr.overview?.image || 'assets/images/pharmacy-lab-main.jpg'),
          overview_badge: cr.overview?.badge || '',
          overview_pill: cr.overview?.pill || '',
          proposed_courses: (cr.proposed_courses || []).map((p: any) => ({
            category: p.category || '',
            name: p.name || '',
            duration: p.duration || '',
            desc: p.desc || '',
          })),
          semester_outline: semesterOutlineItems,
          eligibility_subtitle: cr.eligibility?.subtitle || '',
          eligibility_title: cr.eligibility?.title || '',
          eligibility_hsc_requirement: cr.eligibility?.hsc_requirement || '',
          eligibility_lateral_entry: cr.eligibility?.lateral_entry || '',
          cta_badge: cr.cta_banner?.badge || '',
          cta_title: cr.cta_banner?.title || '',
          cta_subtitle: cr.cta_banner?.subtitle || '',
          cta_btn1_text: cr.cta_banner?.btn1_text || '',
          cta_btn1_link: cr.cta_banner?.btn1_link || '/enquiry',
          cta_btn2_text: cr.cta_banner?.btn2_text || '',
          cta_btn2_link: cr.cta_banner?.btn2_link || 'tel:+918122613300',
        },
      });
      strapi.log.info('Seeded structured courses-page');
    } else if (!existingCourses.semester_outline || existingCourses.semester_outline.length === 0 || !existingCourses.cta_collage_images || existingCourses.cta_collage_images.length === 0) {
      await strapi.documents('api::courses-page.courses-page').update({
        documentId: existingCourses.documentId,
        data: {
          ...(!existingCourses.semester_outline || existingCourses.semester_outline.length === 0 ? { semester_outline: semesterOutlineItems } : {}),
          ...(!existingCourses.cta_collage_images || existingCourses.cta_collage_images.length === 0 ? { cta_collage_images: collageIds } : {}),
        },
      });
      strapi.log.info('Updated semester_outline & cta_collage_images on courses-page');
    }

    // 7. Facilities Page
    const fc = pagesData.facilities || {};
    const existingFacPage = await strapi.documents('api::facilities-page.facilities-page').findFirst();
    if (!existingFacPage) {
      await strapi.documents('api::facilities-page.facilities-page').create({
        data: {
          banner_title: fc.banner?.title || 'Campus & Facilities',
          banner_subtitle: fc.banner?.subtitle || '',
          banner_image: fc.banner?.image || 'assets/images/library-main.jpg',
          banner_image_media: resolveMediaId(mediaMap, fc.banner?.image || 'assets/images/library-main.jpg'),
          overview_subtitle: fc.overview?.subtitle || '',
          overview_title: fc.overview?.title || '',
          overview_description_1: fc.overview?.description_1 || '',
          overview_description_2: fc.overview?.description_2 || '',
          overview_lab_count: fc.overview?.lab_count || '15+ Laboratories',
          overview_hospital_info: fc.overview?.hospital_info || 'VMCH Hospital',
          overview_campus_front_img: fc.overview?.campus_front_img || 'assets/images/campus-front.jpg',
          overview_campus_front_img_media: resolveMediaId(mediaMap, fc.overview?.campus_front_img || 'assets/images/campus-front.jpg'),
          overview_location_tag: fc.overview?.location_tag || '',
          overview_location_sub: fc.overview?.location_sub || '',
          amenities_subtitle: fc.amenities_header?.subtitle || '',
          amenities_title: fc.amenities_header?.title || '',
          amenities_description: fc.amenities_header?.description || '',
          amenities: (fc.amenities || []).map((a: any) => ({
            title: a.title || '',
            desc: a.desc || '',
            image: a.image || '',
            image_media: resolveMediaId(mediaMap, a.image),
          })),
          specialized_labs: (fc.specialized_labs || []).map((l: any) => ({
            title: l.title || '',
            desc: l.description || '',
            image: l.image || '',
            image_media: resolveMediaId(mediaMap, l.image),
          })),
          placements_badge: fc.placements?.badge || '',
          placements_title: fc.placements?.title || '',
          placements_description_1: fc.placements?.description_1 || '',
          placements_stat_1_val: fc.placements?.stat_1_val || '90%',
          placements_stat_1_lbl: fc.placements?.stat_1_lbl || '',
          placements_stat_2_val: fc.placements?.stat_2_val || '3000+',
          placements_stat_2_lbl: fc.placements?.stat_2_lbl || '',
          placements_stat_3_val: fc.placements?.stat_3_val || '₹8.0 LPA',
          placements_stat_3_lbl: fc.placements?.stat_3_lbl || '',
          placements_stat_4_val: fc.placements?.stat_4_val || '₹5.0 LPA',
          placements_stat_4_lbl: fc.placements?.stat_4_lbl || '',
          placements_description_2: fc.placements?.description_2 || '',
          placements_btn_text: fc.placements?.btn_text || '',
          placements_btn_link: fc.placements?.btn_link || '/enquiry',
        },
      });
      strapi.log.info('Seeded structured facilities-page');
    }

    // 8. Anti-Ragging Page
    const ar = pagesData.anti_ragging || {};
    const existingAr = await strapi.documents('api::anti-ragging-page.anti-ragging-page').findFirst();
    if (!existingAr) {
      const consequencesList = ar.policy?.consequences || [
        'Immediate Suspension from attending classes and academic privileges.',
        'Withholding of Results and cancellation of scholarship or financial aid.',
        'Expulsion from Hostels and campus exclusion orders.',
        'Rustication from the university for periods ranging from 1 to 4 semesters.',
        'Filing of Police FIR leading to criminal trial under Indian Penal Code.',
      ];
      await strapi.documents('api::anti-ragging-page.anti-ragging-page').create({
        data: {
          banner_title: ar.banner?.title || 'Anti-Ragging & Student Safety',
          banner_subtitle: ar.banner?.subtitle || '',
          banner_image: ar.banner?.image || 'assets/images/seminar-hall.jpg',
          banner_image_media: resolveMediaId(mediaMap, ar.banner?.image || 'assets/images/seminar-hall.jpg'),
          national_tollfree: ar.helpline?.national_tollfree || '1800-180-5522',
          national_portal: ar.helpline?.national_portal || 'www.antiragging.in',
          campus_cell: ar.helpline?.campus_cell || '+91 812 261 3300',
          policy_subtitle: ar.policy?.subtitle || '',
          policy_title: ar.policy?.title || '',
          policy_quote: ar.policy?.quote || '',
          policy_p1: ar.policy?.p1 || '',
          policy_p2: ar.policy?.p2 || '',
          policy_consequences: consequencesList.map((txt: string) => ({ text: txt })),
          cells: (ar.cells || []).map((c: any) => ({
            badge: c.badge || '',
            title: c.title || '',
            desc: c.desc || '',
            color: c.color || '#D6B56D',
            doc_link: c.doc_link || '',
            doc_pdf: resolveMediaId(mediaMap, c.doc_link),
          })),
          report_subtitle: ar.report_section?.subtitle || '',
          report_title: ar.report_section?.title || '',
          report_description: ar.report_section?.description || '',
        },
      });
      strapi.log.info('Seeded structured anti-ragging-page');
    }

    // 9. Contact Us Page
    const ct = pagesData.contact_us || {};
    const existingContact = await strapi.documents('api::contact-page.contact-page').findFirst();
    if (!existingContact) {
      await strapi.documents('api::contact-page.contact-page').create({
        data: {
          banner_title: ct.banner?.title || 'Contact & Campus Location',
          banner_subtitle: ct.banner?.subtitle || '',
          banner_image: ct.banner?.image || 'assets/images/campus-front.jpg',
          banner_image_media: resolveMediaId(mediaMap, ct.banner?.image || 'assets/images/campus-front.jpg'),
          header_subtitle: ct.section_header?.subtitle || '',
          header_title: ct.section_header?.title || '',
          header_description: ct.section_header?.description || '',
          address_title: ct.address_card?.title || '',
          address_institution: ct.address_card?.institution || '',
          address_text: ct.address_card?.address || '',
          address_badge: ct.address_card?.badge || '',
          phone_title: ct.phone_card?.title || '',
          phone_label: ct.phone_card?.label || '',
          phone_number: ct.phone_card?.phone || '',
          phone_hours: ct.phone_card?.hours || '',
          phone_badge: ct.phone_card?.badge || '',
          email_title: ct.email_card?.title || '',
          email_website: ct.email_card?.website || '',
          email_badge: ct.email_card?.badge || '',
          hours_title: ct.hours_card?.title || '',
          hours_weekday: ct.hours_card?.weekday || '',
          hours_saturday: ct.hours_card?.saturday || '',
          hours_sunday: ct.hours_card?.sunday || '',
          hours_badge: ct.hours_card?.badge || '',
          map_title: ct.map?.title || '',
          map_subtitle: ct.map?.subtitle || '',
          map_embed_url: ct.map?.embed_url || '',
          map_gps: ct.map?.gps || '',
          map_direction_link: ct.map?.direction_link || '',
          commute_subtitle: ct.commute?.subtitle || '',
          commute_title: ct.commute?.title || '',
          commute_description: ct.commute?.description || '',
          commute_cards: (ct.commute?.cards || []).map((cc: any) => ({
            title: cc.title || '',
            desc: cc.desc || '',
            chip: cc.chip || '',
          })),
        },
      });
      strapi.log.info('Seeded structured contact-page');
    }

    // 10. Enquiry Page
    const eq = pagesData.enquiry || {};
    const existingEnqPage = await strapi.documents('api::enquiry-page.enquiry-page').findFirst();
    if (!existingEnqPage) {
      await strapi.documents('api::enquiry-page.enquiry-page').create({
        data: {
          banner_title: eq.banner?.title || 'Admission Enquiry Form 2027–2028',
          banner_subtitle: eq.banner?.subtitle || '',
          banner_image: eq.banner?.image || 'assets/images/pharmacy-lab-main.jpg',
          banner_image_media: resolveMediaId(mediaMap, eq.banner?.image || 'assets/images/pharmacy-lab-main.jpg'),
          intro_badge_pill: eq.intro?.badge_pill || 'Batch 2027–2028',
          intro_title: eq.intro?.title || '',
          intro_description: eq.intro?.description || '',
          helpdesk_phone: eq.helpdesk?.phone || '+91 812 261 3300',
          helpdesk_hours: eq.helpdesk?.hours || '',
          why_apply_title: eq.why_apply?.title || 'Why Choose VEL Pharmacy College?',
          why_apply_items: (eq.why_apply?.items || []).map((w: any) => ({
            title: w.title || w.bold || '',
            desc: w.desc || w.text || '',
          })),
        },
      });
      strapi.log.info('Seeded structured enquiry-page');
    }

    // 10b. Faculties Page
    const fp = pagesData.faculties_page || {};
    const existingFacultiesDirPage = await strapi.documents('api::faculties-page.faculties-page').findFirst();
    if (!existingFacultiesDirPage) {
      await strapi.documents('api::faculties-page.faculties-page').create({
        data: {
          banner_badge: fp.banner?.badge || 'PCI Approved Cadre',
          banner_title: fp.banner?.title || 'Faculty Directory & Academic Mentors',
          banner_subtitle: fp.banner?.subtitle || '',
          banner_image_media: resolveMediaId(mediaMap, fp.banner?.image || 'assets/images/Group_pic.jpg'),
          intro_subtitle: fp.intro?.subtitle || 'Mentors Who Inspire',
          intro_title: fp.intro?.title || 'Experienced Faculty Dedicated to Student Success',
          intro_description: fp.intro?.description || '',
        },
      });
      strapi.log.info('Seeded structured faculties-page');
    }

    // 10c. Highlights Page
    const hlPageData = pagesData.highlights || {};
    const existingHlPage = await strapi.documents('api::highlights-page.highlights-page').findFirst();
    if (!existingHlPage) {
      await strapi.documents('api::highlights-page.highlights-page').create({
        data: {
          banner_title: hlPageData.banner?.title || 'Institutional Highlights & Official Circulars',
          banner_subtitle: hlPageData.banner?.subtitle || '',
          banner_image_media: resolveMediaId(mediaMap, hlPageData.banner?.image || 'assets/images/campus-front.jpg'),
          intro_title: hlPageData.intro?.title || 'Notices, Accreditations & Academic Developments',
          intro_subtitle: hlPageData.intro?.subtitle || '',
        },
      });
      strapi.log.info('Seeded structured highlights-page');
    }

    // 10d. Heading-wise Page Content Collection Type (no raw JSON)
    await seedStructuredPageContents(strapi, pagesData, mediaMap);

    // 11. Link media on existing Highlights & Faculties
    const allHighlights: any[] = await strapi.documents('api::highlight.highlight').findMany({ limit: 100, populate: ['notice_media'] });
    for (const hl of allHighlights) {
      if (!hl.notice_media && hl.notice_image) {
        const mid = resolveMediaId(mediaMap, hl.notice_image);
        if (mid) {
          await strapi.documents('api::highlight.highlight').update({
            documentId: hl.documentId,
            data: { notice_media: mid },
          });
        }
      }
    }
  }

  const allFaculties: any[] = await strapi.documents('api::faculty.faculty').findMany({ limit: 100, populate: ['photo'] });
  for (const fac of allFaculties) {
    if (!fac.photo && fac.image) {
      const mid = resolveMediaId(mediaMap, fac.image);
      if (mid) {
        await strapi.documents('api::faculty.faculty').update({
          documentId: fac.documentId,
          data: { photo: mid },
        });
      }
    }
  }
}

export default {
  register() {
    process.on('uncaughtException', (err: NodeJS.ErrnoException) => {
      if (err?.code === 'ECONNRESET' || err?.code === 'EPIPE' || err?.code === 'ECONNABORTED' || err?.code === 'ECANCELED') {
        return;
      }
      throw err;
    });
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      await ensurePublicPermissions(strapi);
      await ensureAstroApiToken(strapi);
      await seedAll(strapi);

      // Auto-sync CMS content & media changes to frontend/ for Vercel showcase
      const writeActions = new Set(['create', 'update', 'delete', 'publish', 'unpublish']);
      strapi.documents.use(async (context, next) => {
        const result = await next();
        if (
          writeActions.has(context.action) &&
          context.uid.startsWith('api::') &&
          context.uid !== 'api::enquiry.enquiry' &&
          context.uid !== 'api::grievance.grievance'
        ) {
          scheduleSyncToFrontend(strapi);
        }
        return result;
      });

      strapi.db.lifecycles.subscribe({
        models: ['plugin::upload.file'],
        afterCreate() {
          scheduleSyncToFrontend(strapi);
        },
        afterUpdate() {
          scheduleSyncToFrontend(strapi);
        },
        afterDelete() {
          scheduleSyncToFrontend(strapi);
        },
      });

      await runSyncToFrontend(strapi);
    } catch (err) {
      strapi.log.error('Bootstrap seed/media error:', err);
    }
  },
};
