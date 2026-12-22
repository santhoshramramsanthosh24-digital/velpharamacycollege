import fs from 'node:fs';
import path from 'node:path';
import type { Core } from '@strapi/strapi';

const FRONTEND_DIR = path.resolve(process.cwd(), '..', 'frontend');
const FRONTEND_FALLBACK_DIR = path.join(FRONTEND_DIR, 'src', 'data', 'fallback');
const FRONTEND_ASSETS_UPLOADS_DIR = path.join(FRONTEND_DIR, 'public', 'assets', 'uploads');
const STRAPI_UPLOADS_DIR = path.resolve(process.cwd(), 'public', 'uploads');

let syncTimer: NodeJS.Timeout | null = null;
let isSyncing = false;

function syncUploadsFolder() {
  if (!fs.existsSync(STRAPI_UPLOADS_DIR)) return;
  fs.mkdirSync(FRONTEND_ASSETS_UPLOADS_DIR, { recursive: true });

  const isVariant = (name: string) => /^(thumbnail|small|medium|large)_/i.test(name);

  // Clean up unused Strapi-generated thumbnail/size variants in frontend fallback to stay well below Vercel size limits
  for (const existing of fs.readdirSync(FRONTEND_ASSETS_UPLOADS_DIR)) {
    if (isVariant(existing)) {
      try {
        fs.unlinkSync(path.join(FRONTEND_ASSETS_UPLOADS_DIR, existing));
      } catch {
        // ignore
      }
    }
  }

  const files = fs.readdirSync(STRAPI_UPLOADS_DIR);
  for (const file of files) {
    if (file.startsWith('.') || isVariant(file)) continue;
    const src = path.join(STRAPI_UPLOADS_DIR, file);
    const dst = path.join(FRONTEND_ASSETS_UPLOADS_DIR, file);
    try {
      const stat = fs.statSync(src);
      if (!stat.isFile()) continue;
      const needsCopy =
        !fs.existsSync(dst) ||
        fs.statSync(dst).size !== stat.size ||
        fs.statSync(dst).mtimeMs < stat.mtimeMs;
      if (needsCopy) {
        fs.copyFileSync(src, dst);
      }
    } catch {
      // ignore locked/transient files
    }
  }
}

export async function runSyncToFrontend(strapi: Core.Strapi) {
  if (isSyncing) return;
  isSyncing = true;
  try {
    syncUploadsFolder();

    const pagesPath = path.join(FRONTEND_FALLBACK_DIR, 'pages_content.json');
    const existingPages: Record<string, any> = fs.existsSync(pagesPath)
      ? JSON.parse(fs.readFileSync(pagesPath, 'utf8'))
      : {};

    // 1. Site Settings -> general_settings & general_contact
    const ss: any = await strapi.documents('api::site-setting.site-setting').findFirst({
      populate: ['logo_media', 'footer_logo_media', 'favicon_media'],
    });
    if (ss) {
      existingPages.general_settings = {
        ...(existingPages.general_settings || {}),
        ...ss,
        logo_img: ss.logo_media?.url || ss.logo_img || existingPages.general_settings?.logo_img,
        logo_image: ss.logo_media?.url || ss.logo_image || existingPages.general_settings?.logo_image,
        footer_logo: ss.footer_logo_media?.url || ss.footer_logo || existingPages.general_settings?.footer_logo,
        favicon_img: ss.favicon_media?.url || ss.favicon_img || existingPages.general_settings?.favicon_img,
      };
      existingPages.general_contact = {
        ...(existingPages.general_contact || {}),
        college_name: ss.college_name || existingPages.general_contact?.college_name,
        parent_name: ss.parent_name || existingPages.general_contact?.parent_name,
        phone_primary: ss.phone_primary || existingPages.general_contact?.phone_primary,
        phone_secondary: ss.phone_secondary || existingPages.general_contact?.phone_secondary,
        email_primary: ss.email_primary || existingPages.general_contact?.email_primary,
        email_admissions: ss.email_admissions || existingPages.general_contact?.email_admissions,
        anti_ragging_tollfree: ss.anti_ragging_tollfree || existingPages.general_contact?.anti_ragging_tollfree,
        campus_address: ss.campus_address || existingPages.general_contact?.campus_address,
        working_hours: ss.working_hours || existingPages.general_contact?.working_hours,
        admission_status: ss.admission_status || existingPages.general_contact?.admission_status,
      };
    }

    // 2. Home Page + Events + Highlights
    const hp: any = await strapi.documents('api::home-page.home-page').findFirst({
      populate: {
        hero_image_media: true,
        hero_video_media: true,
        hero_emblem_media: true,
        course_spotlight_image_media: true,
        pillars: { populate: ['image_media'] },
        research_labs: { populate: ['image_media'] },
        faq_items: true,
        comparative_faqs: true,
        placement_gallery_images: true,
        placement_achiever_cards: { populate: ['image'] },
      },
    });
    const rawEvents: any[] = await strapi.documents('api::event.event').findMany({
      limit: 100,
      populate: { flyer_image: true, gallery_images: true },
    });
    const events = rawEvents.map((ev: any) => ({
      ...ev,
      flyer_url: ev.flyer_image?.url || ev.flyer_url || '',
      gallery_urls: Array.isArray(ev.gallery_images)
        ? ev.gallery_images.map((g: any) => g?.url).filter(Boolean)
        : [],
    }));
    const rawHighlights: any[] = await strapi.documents('api::highlight.highlight').findMany({
      limit: 100,
      populate: { notice_media: true, gallery_images: true },
    });
    if (rawHighlights.length > 0) {
      existingPages.highlights = {
        ...(existingPages.highlights || {}),
        items: rawHighlights.map((h: any) => ({
          ...h,
          notice_image: h.notice_media?.url || h.notice_image,
          gallery_images: Array.isArray(h.gallery_images)
            ? h.gallery_images.map((g: any) => g?.url).filter(Boolean)
            : [],
        })),
      };
    }
    if (hp) {
      existingPages.home = {
        ...(existingPages.home || {}),
        ...hp,
        hero_image: hp.hero_image_media?.url || hp.hero_image || existingPages.home?.hero_image,
        video_mp4: hp.hero_video_media?.url || hp.video_mp4 || existingPages.home?.video_mp4,
        hero_emblem: hp.hero_emblem_media?.url || existingPages.home?.hero_emblem,
        course_spotlight_image: hp.course_spotlight_image_media?.url || hp.course_spotlight_image,
        pillars: Array.isArray(hp.pillars)
          ? hp.pillars.map((p: any) => ({ ...p, image: p.image_media?.url || p.image }))
          : existingPages.home?.pillars,
        research_labs: Array.isArray(hp.research_labs)
          ? hp.research_labs.map((r: any) => ({ ...r, image: r.image_media?.url || r.image }))
          : existingPages.home?.research_labs,
        placement_gallery_urls: Array.isArray(hp.placement_gallery_images)
          ? hp.placement_gallery_images.map((m: any) => m?.url).filter(Boolean)
          : existingPages.home?.placement_gallery_urls,
        placement_achiever_cards: Array.isArray(hp.placement_achiever_cards)
          ? hp.placement_achiever_cards.map((c: any) => ({ ...c, image_url: c.image?.url || '' }))
          : existingPages.home?.placement_achiever_cards,
        events_highlights: {
          ...(existingPages.home?.events_highlights || {}),
          events: events.length > 0 ? events : existingPages.home?.events_highlights?.events || [],
        },
      };
    }

    // 3. About Us Page
    const ab: any = await strapi.documents('api::about-page.about-page').findFirst({
      populate: [
        'banner_image_media',
        'legacy_image_media',
        'principal_image_media',
        'versatility_items',
        'sister_institutions',
        'vistas_schools',
      ],
    });
    if (ab) {
      existingPages.about_us = {
        ...(existingPages.about_us || {}),
        banner: { title: ab.banner_title, subtitle: ab.banner_subtitle, image: ab.banner_image_media?.url || ab.banner_image },
        welcome: { subtitle: ab.welcome_subtitle, title: ab.welcome_title, paragraph_1: ab.welcome_paragraph_1, paragraph_2: ab.welcome_paragraph_2, paragraph_3: ab.welcome_paragraph_3 },
        career_versatility: { heading: ab.versatility_heading, items: ab.versatility_items || existingPages.about_us?.career_versatility?.items },
        legacy: { subtitle: ab.legacy_subtitle, title: ab.legacy_title, description: ab.legacy_description, image: ab.legacy_image_media?.url || ab.legacy_image, card_heading: ab.legacy_card_heading, p1: ab.legacy_p1, p2: ab.legacy_p2, p3: ab.legacy_p3 },
        vision: { title: ab.vision_title, description: ab.vision_description },
        mission: { title: ab.mission_title, description: ab.mission_description },
        principal_address: { subtitle: ab.principal_subtitle, title: ab.principal_title, description: ab.principal_description, image: ab.principal_image_media?.url || ab.principal_image, name: ab.principal_name, qualification: ab.principal_qualification, designation: ab.principal_designation, department: ab.principal_department, experience: ab.principal_experience, quote: ab.principal_quote },
        sister_institutions: { subtitle: ab.sisters_subtitle, title: ab.sisters_title, description: ab.sisters_description, list: ab.sister_institutions || [], vistas_schools: ab.vistas_schools || [] },
        cta_banner: { title: ab.cta_title, subtitle: ab.cta_subtitle, btn1_text: ab.cta_btn1_text, btn1_link: ab.cta_btn1_link, btn2_text: ab.cta_btn2_text, btn2_link: ab.cta_btn2_link },
      };
    }

    // 4. Leadership Page
    const ld: any = await strapi.documents('api::leadership-page.leadership-page').findFirst({
      populate: { banner_image_media: true, leaders: { populate: ['image_media'] }, gov_cards: true },
    });
    if (ld) {
      existingPages.leadership = {
        ...(existingPages.leadership || {}),
        banner: { title: ld.banner_title, subtitle: ld.banner_subtitle, image: ld.banner_image_media?.url || ld.banner_image },
        section_header: { subtitle: ld.header_subtitle, title: ld.header_title, description: ld.header_description },
        leaders: (ld.leaders || []).map((l: any) => ({
          tag: l.tag,
          name: l.name,
          title: l.title,
          quote: l.quote,
          image: l.image_media?.url || l.image,
          badges: l.badges_csv ? String(l.badges_csv).split(',').map((s: string) => s.trim()).filter(Boolean) : [],
        })),
        governance_philosophy: { subtitle: ld.gov_subtitle, title: ld.gov_title, description: ld.gov_description, cards: ld.gov_cards || [] },
        cta_banner: { title: ld.cta_title, subtitle: ld.cta_subtitle, btn1_text: ld.cta_btn1_text, btn1_link: ld.cta_btn1_link, btn2_text: ld.cta_btn2_text, btn2_link: ld.cta_btn2_link },
      };
    }

    // 5. Courses Page
    const cr: any = await strapi.documents('api::courses-page.courses-page').findFirst({
      populate: [
        'banner_image_media',
        'overview_image_media',
        'syllabus_pdf',
        'cta_collage_images',
        'proposed_courses',
        'semester_outline',
      ],
    });
    if (cr) {
      existingPages.courses = {
        ...(existingPages.courses || {}),
        banner: { badge: cr.banner_badge, title: cr.banner_title, subtitle: cr.banner_subtitle, image: cr.banner_image_media?.url || cr.banner_image },
        syllabus_pdf_url: cr.syllabus_pdf?.url || existingPages.courses?.syllabus_pdf_url,
        cta_collage_urls: Array.isArray(cr.cta_collage_images) ? cr.cta_collage_images.map((m: any) => m.url) : [],
        highlights: { level: cr.highlight_level, duration: cr.highlight_duration, credits: cr.highlight_credits, approval: cr.highlight_approval, curriculum: cr.highlight_curriculum, medium: cr.highlight_medium },
        overview: { subtitle: cr.overview_subtitle, title: cr.overview_title, desc_p1: cr.overview_desc_p1, desc_p2: cr.overview_desc_p2, image: cr.overview_image_media?.url || cr.overview_image, badge: cr.overview_badge, pill: cr.overview_pill },
        proposed_courses: cr.proposed_courses || existingPages.courses?.proposed_courses,
        semester_outline: cr.semester_outline || [],
        eligibility: { subtitle: cr.eligibility_subtitle, title: cr.eligibility_title, hsc_requirement: cr.eligibility_hsc_requirement, lateral_entry: cr.eligibility_lateral_entry },
        cta_banner: { badge: cr.cta_badge, title: cr.cta_title, subtitle: cr.cta_subtitle, btn1_text: cr.cta_btn1_text, btn1_link: cr.cta_btn1_link, btn2_text: cr.cta_btn2_text, btn2_link: cr.cta_btn2_link },
      };
    }

    // 6. Facilities Page
    const fc: any = await strapi.documents('api::facilities-page.facilities-page').findFirst({
      populate: {
        banner_image_media: true,
        overview_campus_front_img_media: true,
        amenities: { populate: ['image_media'] },
        specialized_labs: { populate: ['image_media'] },
      },
    });
    if (fc) {
      existingPages.facilities = {
        ...(existingPages.facilities || {}),
        banner: { title: fc.banner_title, subtitle: fc.banner_subtitle, image: fc.banner_image_media?.url || fc.banner_image },
        overview: { subtitle: fc.overview_subtitle, title: fc.overview_title, description_1: fc.overview_description_1, description_2: fc.overview_description_2, lab_count: fc.overview_lab_count, hospital_info: fc.overview_hospital_info, campus_front_img: fc.overview_campus_front_img_media?.url || fc.overview_campus_front_img, location_tag: fc.overview_location_tag, location_sub: fc.overview_location_sub },
        amenities_header: { subtitle: fc.amenities_subtitle, title: fc.amenities_title, description: fc.amenities_description },
        amenities: (fc.amenities || []).map((a: any) => ({ title: a.title, desc: a.desc, image: a.image_media?.url || a.image })),
        specialized_labs: (fc.specialized_labs || []).map((l: any) => ({ title: l.title, description: l.desc, image: l.image_media?.url || l.image })),
        placements: { badge: fc.placements_badge, title: fc.placements_title, description_1: fc.placements_description_1, stat_1_val: fc.placements_stat_1_val, stat_1_lbl: fc.placements_stat_1_lbl, stat_2_val: fc.placements_stat_2_val, stat_2_lbl: fc.placements_stat_2_lbl, stat_3_val: fc.placements_stat_3_val, stat_3_lbl: fc.placements_stat_3_lbl, stat_4_val: fc.placements_stat_4_val, stat_4_lbl: fc.placements_stat_4_lbl, description_2: fc.placements_description_2, btn_text: fc.placements_btn_text, btn_link: fc.placements_btn_link },
      };
    }

    // 7. Faculties Page & Highlights Page & Highlights Items
    const fp: any = await strapi.documents('api::faculties-page.faculties-page').findFirst({ populate: ['banner_image_media'] });
    if (fp) {
      existingPages.faculties_page = {
        banner: { badge: fp.banner_badge, title: fp.banner_title, subtitle: fp.banner_subtitle, image: fp.banner_image_media?.url || existingPages.faculties_page?.banner?.image },
        intro: { subtitle: fp.intro_subtitle, title: fp.intro_title, description: fp.intro_description },
      };
    }

    const hlp: any = await strapi.documents('api::highlights-page.highlights-page').findFirst({ populate: ['banner_image_media'] });
    const hlItems: any[] = await strapi.documents('api::highlight.highlight').findMany({ limit: 100, status: 'published', populate: ['notice_media', 'gallery_images'] });
    existingPages.highlights = {
      ...(existingPages.highlights || {}),
      ...(hlp ? {
        banner: { title: hlp.banner_title, subtitle: hlp.banner_subtitle, image: hlp.banner_image_media?.url || existingPages.highlights?.banner?.image },
        intro: { title: hlp.intro_title, subtitle: hlp.intro_subtitle },
      } : {}),
      items: hlItems.length > 0
        ? hlItems.map((h: any) => ({
            ...h,
            notice_image: h.notice_media?.url || h.notice_image,
            gallery_images: Array.isArray(h.gallery_images)
              ? h.gallery_images.map((g: any) => g?.url).filter(Boolean)
              : [],
          }))
        : existingPages.highlights?.items || [],
    };

    // 8. Student Corner Page
    const sc: any = await strapi.documents('api::student-corner-page.student-corner-page').findFirst({
      populate: {
        banner_image_media: true,
        discussion_threads: true,
        live_events: true,
        clubs: true,
        sports_facilities: true,
        gallery_items: { populate: ['image_media'] },
      },
    });
    if (sc) {
      existingPages.student_corner = {
        ...sc,
        banner_image: sc.banner_image_media?.url || sc.banner_image,
        gallery_items: Array.isArray(sc.gallery_items)
          ? sc.gallery_items.map((g: any) => ({ ...g, image: g.image_media?.url || g.image }))
          : [],
      };
    }

    // 9. Anti-Ragging, Contact, Enquiry Pages
    const ar: any = await strapi.documents('api::anti-ragging-page.anti-ragging-page').findFirst({
      populate: { banner_image_media: true, policy_consequences: true, cells: { populate: ['doc_pdf'] } },
    });
    if (ar) {
      existingPages.anti_ragging = {
        banner: { title: ar.banner_title, subtitle: ar.banner_subtitle, image: ar.banner_image_media?.url || ar.banner_image },
        helpline: { national_tollfree: ar.national_tollfree, national_portal: ar.national_portal, campus_cell: ar.campus_cell },
        policy: { subtitle: ar.policy_subtitle, title: ar.policy_title, quote: ar.policy_quote, p1: ar.policy_p1, p2: ar.policy_p2, consequences: (ar.policy_consequences || []).map((c: any) => c.text) },
        cells: (ar.cells || []).map((c: any) => ({ badge: c.badge, title: c.title, desc: c.desc, color: c.color, doc_link: c.doc_pdf?.url || c.doc_link })),
        report_section: { subtitle: ar.report_subtitle, title: ar.report_title, description: ar.report_description },
      };
    }

    const ct: any = await strapi.documents('api::contact-page.contact-page').findFirst({
      populate: ['banner_image_media', 'commute_cards'],
    });
    if (ct) {
      existingPages.contact_us = {
        banner: { title: ct.banner_title, subtitle: ct.banner_subtitle, image: ct.banner_image_media?.url || ct.banner_image },
        section_header: { subtitle: ct.header_subtitle, title: ct.header_title, description: ct.header_description },
        address_card: { title: ct.address_title, institution: ct.address_institution, address: ct.address_text, badge: ct.address_badge },
        phone_card: { title: ct.phone_title, label: ct.phone_label, phone: ct.phone_number, hours: ct.phone_hours, badge: ct.phone_badge },
        email_card: { title: ct.email_title, website: ct.email_website, badge: ct.email_badge },
        hours_card: { title: ct.hours_title, weekday: ct.hours_weekday, saturday: ct.hours_saturday, sunday: ct.hours_sunday, badge: ct.hours_badge },
        map: { title: ct.map_title, subtitle: ct.map_subtitle, embed_url: ct.map_embed_url, gps: ct.map_gps, direction_link: ct.map_direction_link },
        commute: { subtitle: ct.commute_subtitle, title: ct.commute_title, description: ct.commute_description, cards: ct.commute_cards || [] },
      };
    }

    const eq: any = await strapi.documents('api::enquiry-page.enquiry-page').findFirst({
      populate: ['banner_image_media', 'why_apply_items'],
    });
    if (eq) {
      existingPages.enquiry = {
        banner: { title: eq.banner_title, subtitle: eq.banner_subtitle, image: eq.banner_image_media?.url || eq.banner_image },
        intro: { badge_pill: eq.intro_badge_pill, title: eq.intro_title, description: eq.intro_description },
        helpdesk: { phone: eq.helpdesk_phone, hours: eq.helpdesk_hours },
        why_apply: { title: eq.why_apply_title, items: eq.why_apply_items || [] },
      };
    }

    // 10. Apply Page Content (Collection Type) section overrides so they also persist into fallback JSON
    const allPc: any[] = await strapi.documents('api::page-content.page-content').findMany({
      limit: 100,
      populate: { sections: { populate: { image: true, items: { populate: ['image'] } } } },
    });
    for (const pc of allPc) {
      const k = pc.page_key;
      if (!k || !existingPages[k] || !Array.isArray(pc.sections)) continue;
      for (const s of pc.sections) {
        const sk = s?.section_key;
        if (!sk) continue;
        if (sk === 'banner') {
          existingPages[k].banner = {
            ...(existingPages[k].banner || {}),
            ...(s.title ? { title: s.title } : {}),
            ...(s.subtitle ? { subtitle: s.subtitle } : {}),
            ...(s.image?.url ? { image: s.image.url } : {}),
          };
        } else if (sk === 'legacy' || sk === 'overview' || sk === 'principal_address') {
          existingPages[k][sk] = {
            ...(existingPages[k][sk] || {}),
            ...(s.subtitle ? { subtitle: s.subtitle } : {}),
            ...(s.title ? { title: s.title } : {}),
            ...(s.image?.url ? { image: s.image.url, campus_front_img: s.image.url } : {}),
          };
        } else if (sk === 'intro' || sk === 'vision' || sk === 'mission') {
          existingPages[k][sk] = {
            ...(existingPages[k][sk] || {}),
            ...(s.subtitle ? { subtitle: s.subtitle } : {}),
            ...(s.title ? { title: s.title } : {}),
            ...(s.description ? { description: s.description } : {}),
          };
        } else if (sk === 'cta_banner') {
          existingPages[k].cta_banner = {
            ...(existingPages[k].cta_banner || {}),
            ...(s.title ? { title: s.title } : {}),
            ...(s.subtitle ? { subtitle: s.subtitle } : {}),
            ...(s.primary_button_text ? { btn1_text: s.primary_button_text } : {}),
            ...(s.primary_button_link ? { btn1_link: s.primary_button_link } : {}),
            ...(s.secondary_button_text ? { btn2_text: s.secondary_button_text } : {}),
            ...(s.secondary_button_link ? { btn2_link: s.secondary_button_link } : {}),
          };
        }
      }
    }

    fs.mkdirSync(FRONTEND_FALLBACK_DIR, { recursive: true });
    fs.writeFileSync(pagesPath, JSON.stringify(existingPages, null, 2), 'utf8');

    // 11. Faculties JSON
    const faculties: any[] = await strapi.documents('api::faculty.faculty').findMany({
      limit: 100,
      sort: 'sno:asc',
      populate: ['photo'],
    });
    if (faculties.length > 0) {
      const facJson = faculties.map((f: any) => ({
        ...f,
        image: f.photo?.url || f.image,
      }));
      fs.writeFileSync(path.join(FRONTEND_FALLBACK_DIR, 'faculties.json'), JSON.stringify(facJson, null, 2), 'utf8');
    }

    strapi.log.info('[AutoSync] Synced Strapi content & media to frontend/public/assets/uploads and frontend/src/data/fallback/');
  } catch (err) {
    strapi.log.error('[AutoSync] Failed syncing to frontend:', err);
  } finally {
    isSyncing = false;
  }
}

export function scheduleSyncToFrontend(strapi: Core.Strapi) {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    void runSyncToFrontend(strapi);
  }, 800);
}
