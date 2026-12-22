import pagesFallback from '../data/fallback/pages_content.json';
import facultiesFallback from '../data/fallback/faculties.json';
import seoFallback from '../data/fallback/seo_geo_aeo.json';
import syllabusFallback from '../data/fallback/syllabus_nep2020.json';
import { pqcEncrypt } from './pqc';

const STRAPI_URL = (import.meta.env.STRAPI_URL || process.env.STRAPI_URL || 'http://127.0.0.1:1337').replace(/\/+$/, '');
const STRAPI_PUBLIC_URL = (import.meta.env.STRAPI_PUBLIC_URL || process.env.STRAPI_PUBLIC_URL || STRAPI_URL).replace(/\/+$/, '');
const STRAPI_API_TOKEN = import.meta.env.STRAPI_API_TOKEN || process.env.STRAPI_API_TOKEN || '';

let cachedMediaMap: Map<string, string> | null = null;
let cachedMediaExpires = 0;
let strapiReachable = true;

export async function getStrapiMediaMap(): Promise<Map<string, string>> {
  const now = Date.now();
  if (cachedMediaMap && now < cachedMediaExpires) return cachedMediaMap;

  const map = new Map<string, string>();
  const files = await strapiFetch<any[]>('/upload/files?pagination[pageSize]=500');
  if (Array.isArray(files)) {
    for (const f of files) {
      if (!f?.url) continue;
      const fullUrl = f.url.startsWith('http') ? f.url : `${STRAPI_PUBLIC_URL}${f.url}`;
      if (f.caption) map.set(String(f.caption).toLowerCase(), fullUrl);
      if (f.name) map.set(String(f.name).toLowerCase(), fullUrl);
    }
    if (map.size > 0) {
      cachedMediaMap = map;
      cachedMediaExpires = now + 60_000;
    }
  }
  return map;
}

export function assetUrl(input?: string | { url?: string } | null): string {
  if (!input) return '';
  const raw = typeof input === 'object' ? input.url || '' : String(input);
  if (!raw) return '';
  let path = raw.replace(/\\/g, '/');
  if (path.includes('VMCH VIDEO - SUBBHIKRISHNAN.mp4')) {
    path = 'assets/videos/vmch-campus-hero.mp4';
  }
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith('/uploads/')) {
    return strapiReachable ? `${STRAPI_PUBLIC_URL}${path}` : `/assets${path}`;
  }

  // If Strapi Media Map is cached, resolve any assets/... path to its Strapi /uploads/... URL
  if (cachedMediaMap) {
    const clean = path.replace(/^\/+/, '').toLowerCase();
    const base = clean.split('/').pop() || clean;
    const hit = cachedMediaMap.get(clean) || cachedMediaMap.get(base);
    if (hit) return hit;
  }

  return path.startsWith('/') ? path : `/${path}`;
}

export function mediaOrString(mediaObj?: { url?: string } | null, strFallback?: string | null): string {
  if (mediaObj && typeof mediaObj === 'object' && mediaObj.url) {
    return assetUrl(mediaObj.url);
  }
  return assetUrl(strFallback || '');
}

export async function strapiFetch<T>(endpoint: string, init?: RequestInit): Promise<T | null> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(init?.headers as Record<string, string> | undefined),
    };
    if (STRAPI_API_TOKEN) {
      headers.Authorization = `Bearer ${STRAPI_API_TOKEN}`;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${STRAPI_URL}/api${endpoint}`, {
      ...init,
      headers,
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return null;
    strapiReachable = true;
    return (await res.json()) as T;
  } catch {
    strapiReachable = false;
    return null;
  }
}

export async function getSiteSettings(): Promise<Record<string, any>> {
  await getStrapiMediaMap();
  const res = await strapiFetch<{ data?: any }>('/site-setting?populate=*');
  if (res?.data) {
    const d = res.data;
    return {
      ...(pagesFallback as any).general_settings,
      ...Object.fromEntries(
        Object.entries(d).filter(([, v]) => v !== null && v !== undefined && v !== '')
      ),
      logo_image: d.logo_media?.url ? assetUrl(d.logo_media.url) : assetUrl(d.logo_image || (pagesFallback as any).general_settings?.logo_image),
      footer_logo: d.footer_logo_media?.url ? assetUrl(d.footer_logo_media.url) : assetUrl('assets/images/VPC NEW LOGO.jpeg'),
      favicon: d.favicon_media?.url ? assetUrl(d.favicon_media.url) : assetUrl('assets/images/logo-icon.png'),
      preloader_video: d.preloader_video_media?.url ? assetUrl(d.preloader_video_media.url) : assetUrl(d.preloader_video || (pagesFallback as any).general_settings?.preloader_video),
    };
  }
  return (pagesFallback as any).general_settings || {};
}

export async function getContactSettings(): Promise<Record<string, any>> {
  const ss = await getSiteSettings();
  const base = (pagesFallback as any).general_contact || {};
  return {
    ...base,
    college_name: ss.college_name || base.college_name,
    parent_name: ss.parent_name || base.parent_name,
    phone_primary: ss.phone_primary || base.phone_primary,
    phone_secondary: ss.phone_secondary || base.phone_secondary,
    email_primary: ss.email_primary || base.email_primary,
    email_admissions: ss.email_admissions || base.email_admissions,
    anti_ragging_tollfree: ss.anti_ragging_tollfree || base.anti_ragging_tollfree,
    campus_address: ss.campus_address || base.campus_address,
    working_hours: ss.working_hours || base.working_hours,
    admission_status: ss.admission_status || base.admission_status,
  };
}

export async function getHomePageData(): Promise<Record<string, any>> {
  await getStrapiMediaMap();
  const res = await strapiFetch<{ data?: any }>(
    '/home-page?populate[hero_image_media]=true&populate[hero_video_media]=true&populate[hero_emblem_media]=true&populate[course_spotlight_image_media]=true&populate[pillars][populate][image_media]=true&populate[research_labs][populate][image_media]=true&populate[faq_items]=true&populate[comparative_faqs]=true&populate[placement_gallery_images]=true&populate[placement_achiever_cards][populate][image]=true'
  );
  if (res?.data) {
    const d = res.data;
    return {
      ...d,
      hero_image: d.hero_image_media?.url || d.hero_image,
      video_mp4: d.hero_video_media?.url || d.video_mp4,
      hero_emblem: d.hero_emblem_media?.url || 'assets/images/college-logo-circle.png',
      course_spotlight_image: d.course_spotlight_image_media?.url || d.course_spotlight_image,
      pillars: Array.isArray(d.pillars)
        ? d.pillars.map((p: any) => ({ ...p, image: p.image_media?.url || p.image }))
        : undefined,
      research_labs: Array.isArray(d.research_labs)
        ? d.research_labs.map((r: any) => ({ ...r, image: r.image_media?.url || r.image }))
        : undefined,
      placement_gallery_urls: Array.isArray(d.placement_gallery_images)
        ? d.placement_gallery_images.map((m: any) => m?.url).filter(Boolean)
        : undefined,
      placement_achiever_cards: Array.isArray(d.placement_achiever_cards)
        ? d.placement_achiever_cards.map((c: any) => ({
            ...c,
            image_url: c.image?.url || '',
          }))
        : undefined,
    };
  }
  return (pagesFallback as any).home || {};
}

export function slugifyEvent(ev: any): string {
  if (ev?.slug) return String(ev.slug).trim();
  const base = String(ev?.title || ev?.documentId || ev?.id || 'event')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'event';
}

export async function getEvents(): Promise<any[]> {
  await getStrapiMediaMap();
  const res = await strapiFetch<{ data?: any[] }>('/events?populate=*&sort=date:asc&pagination[pageSize]=100');
  if (res?.data && res.data.length > 0) {
    return res.data.map((ev: any) => ({
      ...ev,
      flyer_url: ev.flyer_image?.url || ev.flyer_url || '',
      gallery_urls: Array.isArray(ev.gallery_images)
        ? ev.gallery_images.map((g: any) => g?.url).filter(Boolean)
        : [],
    }));
  }
  return (pagesFallback as any).home?.events_highlights?.events || [];
}

export async function getHighlights(): Promise<any[]> {
  await getStrapiMediaMap();
  const res = await strapiFetch<{ data?: any[] }>('/highlights?populate[notice_media]=true&populate[gallery_images]=true&pagination[pageSize]=100');
  if (res?.data && res.data.length > 0) {
    return res.data.map((h: any) => ({
      ...h,
      notice_image: h.notice_media?.url || h.notice_image,
      gallery_images: Array.isArray(h.gallery_images)
        ? h.gallery_images.map((g: any) => g?.url).filter(Boolean)
        : [],
    }));
  }
  return (pagesFallback as any).highlights?.items || [];
}

export async function getStudentCornerPageData(): Promise<Record<string, any>> {
  await getStrapiMediaMap();
  const res = await strapiFetch<{ data?: any }>(
    '/student-corner-page?populate[banner_image_media]=true&populate[discussion_threads]=true&populate[live_events]=true&populate[clubs]=true&populate[sports_facilities]=true&populate[gallery_items][populate][image_media]=true'
  );
  if (res?.data) {
    const d = res.data;
    return {
      ...d,
      banner_image: d.banner_image_media?.url || d.banner_image,
      gallery_items: Array.isArray(d.gallery_items)
        ? d.gallery_items.map((g: any) => ({ ...g, image: g.image_media?.url || g.image }))
        : undefined,
    };
  }
  return (pagesFallback as any).student_corner || {};
}

export async function getPageContent<T = Record<string, any>>(pageKey: string): Promise<T> {
  await getStrapiMediaMap();
  const fb = ((pagesFallback as any)[pageKey] || {}) as any;
  let result: Record<string, any> = fb;

  if (pageKey === 'about_us') {
    const res = await strapiFetch<{ data?: any }>(
      '/about-page?populate[banner_image_media]=true&populate[legacy_image_media]=true&populate[principal_image_media]=true&populate[versatility_items]=true&populate[sister_institutions]=true&populate[vistas_schools]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        welcome: { subtitle: d.welcome_subtitle, title: d.welcome_title, paragraph_1: d.welcome_paragraph_1, paragraph_2: d.welcome_paragraph_2, paragraph_3: d.welcome_paragraph_3 },
        career_versatility: { heading: d.versatility_heading, items: d.versatility_items || fb.career_versatility?.items },
        legacy: { subtitle: d.legacy_subtitle, title: d.legacy_title, description: d.legacy_description, image: d.legacy_image_media?.url || d.legacy_image, card_heading: d.legacy_card_heading, p1: d.legacy_p1, p2: d.legacy_p2, p3: d.legacy_p3 },
        vision: { title: d.vision_title, description: d.vision_description },
        mission: { title: d.mission_title, description: d.mission_description },
        principal_address: { subtitle: d.principal_subtitle, title: d.principal_title, description: d.principal_description, image: d.principal_image_media?.url || d.principal_image, name: d.principal_name, qualification: d.principal_qualification, designation: d.principal_designation, department: d.principal_department, experience: d.principal_experience, quote: d.principal_quote },
        sister_institutions: { subtitle: d.sisters_subtitle, title: d.sisters_title, description: d.sisters_description, list: d.sister_institutions || fb.sister_institutions?.list, vistas_schools: d.vistas_schools || fb.sister_institutions?.vistas_schools },
        cta_banner: { title: d.cta_title, subtitle: d.cta_subtitle, btn1_text: d.cta_btn1_text, btn1_link: d.cta_btn1_link, btn2_text: d.cta_btn2_text, btn2_link: d.cta_btn2_link },
      };
    }
  } else if (pageKey === 'leadership') {
    const res = await strapiFetch<{ data?: any }>(
      '/leadership-page?populate[banner_image_media]=true&populate[leaders][populate][image_media]=true&populate[gov_cards]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        section_header: { subtitle: d.header_subtitle, title: d.header_title, description: d.header_description },
        leaders: (d.leaders || []).map((l: any) => ({
          tag: l.tag,
          name: l.name,
          title: l.title,
          quote: l.quote,
          image: l.image_media?.url || l.image,
          badges: l.badges_csv ? String(l.badges_csv).split(',').map((s: string) => s.trim()).filter(Boolean) : [],
        })),
        governance_philosophy: { subtitle: d.gov_subtitle, title: d.gov_title, description: d.gov_description, cards: d.gov_cards || [] },
        cta_banner: { title: d.cta_title, subtitle: d.cta_subtitle, btn1_text: d.cta_btn1_text, btn1_link: d.cta_btn1_link, btn2_text: d.cta_btn2_text, btn2_link: d.cta_btn2_link },
      };
    }
  } else if (pageKey === 'courses') {
    await getStrapiMediaMap();
    const res = await strapiFetch<{ data?: any }>(
      '/courses-page?populate[banner_image_media]=true&populate[overview_image_media]=true&populate[syllabus_pdf]=true&populate[cta_collage_images]=true&populate[proposed_courses]=true&populate[semester_outline]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { badge: d.banner_badge, title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        syllabus_pdf_url: d.syllabus_pdf?.url ? assetUrl(d.syllabus_pdf.url) : assetUrl('assets/docs/B.Pharm_Syllabus_2026_NEP2020.pdf'),
        cta_collage_urls: Array.isArray(d.cta_collage_images) ? d.cta_collage_images.map((m: any) => assetUrl(m.url)) : [],
        highlights: { level: d.highlight_level, duration: d.highlight_duration, credits: d.highlight_credits, approval: d.highlight_approval, curriculum: d.highlight_curriculum, medium: d.highlight_medium },
        overview: { subtitle: d.overview_subtitle, title: d.overview_title, desc_p1: d.overview_desc_p1, desc_p2: d.overview_desc_p2, image: d.overview_image_media?.url || d.overview_image, badge: d.overview_badge, pill: d.overview_pill },
        proposed_courses: d.proposed_courses || fb.proposed_courses,
        semester_outline: d.semester_outline || [],
        eligibility: { subtitle: d.eligibility_subtitle, title: d.eligibility_title, hsc_requirement: d.eligibility_hsc_requirement, lateral_entry: d.eligibility_lateral_entry },
        cta_banner: { badge: d.cta_badge, title: d.cta_title, subtitle: d.cta_subtitle, btn1_text: d.cta_btn1_text, btn1_link: d.cta_btn1_link, btn2_text: d.cta_btn2_text, btn2_link: d.cta_btn2_link },
      };
    }
  } else if (pageKey === 'facilities') {
    const res = await strapiFetch<{ data?: any }>(
      '/facilities-page?populate[banner_image_media]=true&populate[overview_campus_front_img_media]=true&populate[amenities][populate][image_media]=true&populate[specialized_labs][populate][image_media]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        overview: { subtitle: d.overview_subtitle, title: d.overview_title, description_1: d.overview_description_1, description_2: d.overview_description_2, lab_count: d.overview_lab_count, hospital_info: d.overview_hospital_info, campus_front_img: d.overview_campus_front_img_media?.url || d.overview_campus_front_img, location_tag: d.overview_location_tag, location_sub: d.overview_location_sub },
        amenities_header: { subtitle: d.amenities_subtitle, title: d.amenities_title, description: d.amenities_description },
        amenities: (d.amenities || []).map((a: any) => ({ title: a.title, desc: a.desc, image: a.image_media?.url || a.image })),
        specialized_labs: (d.specialized_labs || []).map((l: any) => ({ title: l.title, description: l.desc, image: l.image_media?.url || l.image })),
        placements: { badge: d.placements_badge, title: d.placements_title, description_1: d.placements_description_1, stat_1_val: d.placements_stat_1_val, stat_1_lbl: d.placements_stat_1_lbl, stat_2_val: d.placements_stat_2_val, stat_2_lbl: d.placements_stat_2_lbl, stat_3_val: d.placements_stat_3_val, stat_3_lbl: d.placements_stat_3_lbl, stat_4_val: d.placements_stat_4_val, stat_4_lbl: d.placements_stat_4_lbl, description_2: d.placements_description_2, btn_text: d.placements_btn_text, btn_link: d.placements_btn_link },
      };
    }
  } else if (pageKey === 'anti_ragging') {
    const res = await strapiFetch<{ data?: any }>(
      '/anti-ragging-page?populate[banner_image_media]=true&populate[policy_consequences]=true&populate[cells][populate][doc_pdf]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        helpline: { national_tollfree: d.national_tollfree, national_portal: d.national_portal, campus_cell: d.campus_cell },
        policy: { subtitle: d.policy_subtitle, title: d.policy_title, quote: d.policy_quote, p1: d.policy_p1, p2: d.policy_p2, consequences: (d.policy_consequences || []).map((c: any) => c.text) },
        cells: (d.cells || []).map((c: any) => ({ badge: c.badge, title: c.title, desc: c.desc, color: c.color, doc_link: c.doc_pdf?.url || c.doc_link })),
        report_section: { subtitle: d.report_subtitle, title: d.report_title, description: d.report_description },
      };
    }
  } else if (pageKey === 'contact_us') {
    const res = await strapiFetch<{ data?: any }>(
      '/contact-page?populate[banner_image_media]=true&populate[commute_cards]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        section_header: { subtitle: d.header_subtitle, title: d.header_title, description: d.header_description },
        address_card: { title: d.address_title, institution: d.address_institution, address: d.address_text, badge: d.address_badge },
        phone_card: { title: d.phone_title, label: d.phone_label, phone: d.phone_number, hours: d.phone_hours, badge: d.phone_badge },
        email_card: { title: d.email_title, website: d.email_website, badge: d.email_badge },
        hours_card: { title: d.hours_title, weekday: d.hours_weekday, saturday: d.hours_saturday, sunday: d.hours_sunday, badge: d.hours_badge },
        map: { title: d.map_title, subtitle: d.map_subtitle, embed_url: d.map_embed_url, gps: d.map_gps, direction_link: d.map_direction_link },
        commute: { subtitle: d.commute_subtitle, title: d.commute_title, description: d.commute_description, cards: d.commute_cards || [] },
      };
    }
  } else if (pageKey === 'enquiry') {
    const res = await strapiFetch<{ data?: any }>(
      '/enquiry-page?populate[banner_image_media]=true&populate[why_apply_items]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: { title: d.banner_title, subtitle: d.banner_subtitle, image: d.banner_image_media?.url || d.banner_image },
        intro: { badge_pill: d.intro_badge_pill, title: d.intro_title, description: d.intro_description },
        helpdesk: { phone: d.helpdesk_phone, hours: d.helpdesk_hours },
        why_apply: { title: d.why_apply_title, items: d.why_apply_items || [] },
      };
    }
  } else if (pageKey === 'home_page' || pageKey === 'home') {
    const homeData = await getHomePageData();
    if (homeData && Object.keys(homeData).length > 0) {
      result = { ...fb, ...homeData };
    }
  } else if (pageKey === 'faculties_page') {
    const res = await strapiFetch<{ data?: any }>(
      '/faculties-page?populate[banner_image_media]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: {
          badge: d.banner_badge || fb.banner?.badge,
          title: d.banner_title || fb.banner?.title,
          subtitle: d.banner_subtitle || fb.banner?.subtitle,
          image: d.banner_image_media?.url || fb.banner?.image,
        },
        intro: {
          subtitle: d.intro_subtitle || fb.intro?.subtitle,
          title: d.intro_title || fb.intro?.title,
          description: d.intro_description || fb.intro?.description,
        },
      };
    }
  } else if (pageKey === 'highlights') {
    const res = await strapiFetch<{ data?: any }>(
      '/highlights-page?populate[banner_image_media]=true'
    );
    if (res?.data) {
      const d = res.data;
      result = {
        ...fb,
        banner: {
          title: d.banner_title || fb.banner?.title,
          subtitle: d.banner_subtitle || fb.banner?.subtitle,
          image: d.banner_image_media?.url || fb.banner?.image,
        },
        intro: {
          title: d.intro_title || fb.intro?.title,
          subtitle: d.intro_subtitle || fb.intro?.subtitle,
        },
      };
    }
  }

  return applyPageContentSections(pageKey, result) as Promise<T>;
}

async function applyPageContentSections(pageKey: string, base: Record<string, any>): Promise<Record<string, any>> {
  const res = await strapiFetch<{ data?: Array<{ sections?: any[] }> }>(
    `/page-contents?filters[page_key][$eq]=${encodeURIComponent(pageKey)}&populate[sections][populate][image]=true&populate[sections][populate][items][populate][image]=true`
  );
  const sections = res?.data?.[0]?.sections;
  if (!Array.isArray(sections) || sections.length === 0) return base;

  const out = { ...base };
  for (const s of sections) {
    const k = s?.section_key;
    if (!k) continue;
    if (k === 'banner') {
      out.banner = {
        ...(out.banner || {}),
        ...(s.title ? { title: s.title } : {}),
        ...(s.subtitle ? { subtitle: s.subtitle } : {}),
        ...(s.image?.url ? { image: s.image.url } : {}),
      };
    } else if (k === 'legacy' || k === 'overview' || k === 'principal_address') {
      out[k] = {
        ...(out[k] || {}),
        ...(s.subtitle ? { subtitle: s.subtitle } : {}),
        ...(s.title ? { title: s.title } : {}),
        ...(s.image?.url ? { image: s.image.url, campus_front_img: s.image.url } : {}),
      };
    } else if (k === 'intro' || k === 'vision' || k === 'mission') {
      out[k] = {
        ...(out[k] || {}),
        ...(s.subtitle ? { subtitle: s.subtitle } : {}),
        ...(s.title ? { title: s.title } : {}),
        ...(s.description ? { description: s.description } : {}),
      };
    } else if (k === 'cta_banner') {
      out.cta_banner = {
        ...(out.cta_banner || {}),
        ...(s.title ? { title: s.title } : {}),
        ...(s.subtitle ? { subtitle: s.subtitle } : {}),
        ...(s.primary_button_text ? { btn1_text: s.primary_button_text } : {}),
        ...(s.primary_button_link ? { btn1_link: s.primary_button_link } : {}),
        ...(s.secondary_button_text ? { btn2_text: s.secondary_button_text } : {}),
        ...(s.secondary_button_link ? { btn2_link: s.secondary_button_link } : {}),
      };
    }
  }
  return out;
}

export async function getAllPagesContent(): Promise<Record<string, any>> {
  await getStrapiMediaMap();
  return pagesFallback as any;
}

export async function getFaculties(): Promise<any[]> {
  await getStrapiMediaMap();
  const res = await strapiFetch<{ data?: any[] }>(
    '/faculties?populate[photo]=true&sort=sno:asc&pagination[pageSize]=100'
  );
  if (res?.data && res.data.length > 0) {
    return res.data.map((f: any) => ({
      ...f,
      image: f.photo?.url ? assetUrl(f.photo.url) : assetUrl(f.image),
    }));
  }
  return facultiesFallback as any[];
}

export async function getSeoConfig(): Promise<Record<string, any>> {
  const res = await strapiFetch<{ data?: any }>('/seo-config');
  if (res?.data) {
    return {
      ...(seoFallback as any),
      ...res.data,
    };
  }
  return seoFallback as any;
}

export async function getSyllabusData(): Promise<Record<string, any>> {
  const res = await strapiFetch<{ data?: any }>('/syllabus-curriculum');
  if (res?.data?.data) {
    return res.data.data;
  }
  return syllabusFallback as any;
}

export async function submitAdmissionEnquiry(payload: {
  student_name: string;
  email: string;
  phone: string;
  program?: string;
  qualification?: string;
  city?: string;
  message?: string;
  source_page?: string;
}): Promise<{ ok: boolean; id?: string | number; storedIn: 'strapi' | 'fallback'; pqcSealed: boolean; error?: string }> {
  const pqcEnvelope = pqcEncrypt(payload);
  const res = await strapiFetch<{ data?: { id?: number; documentId?: string } }>('/enquiries', {
    method: 'POST',
    body: JSON.stringify({
      data: {
        ...payload,
        ...(pqcEnvelope ? { pqc_encrypted_payload: pqcEnvelope } : {}),
      },
    }),
  });
  if (res?.data) {
    return { ok: true, id: res.data.documentId || res.data.id, storedIn: 'strapi', pqcSealed: Boolean(pqcEnvelope) };
  }
  return {
    ok: false,
    storedIn: 'fallback',
    pqcSealed: Boolean(pqcEnvelope),
    error: 'Strapi CMS / PostgreSQL is not reachable yet. Start Strapi with PostgreSQL to persist enquiries.',
  };
}

export async function submitGrievance(payload: {
  student_name: string;
  student_contact: string;
  incident_type: string;
  incident_location: string;
  incident_details: string;
}): Promise<{ ok: boolean; pqcSealed: boolean }> {
  const pqcEnvelope = pqcEncrypt(payload);
  const res = await strapiFetch<{ data?: { id?: number; documentId?: string } }>('/grievances', {
    method: 'POST',
    body: JSON.stringify({
      data: {
        ...payload,
        ...(pqcEnvelope ? { pqc_encrypted_payload: pqcEnvelope } : {}),
      },
    }),
  });
  return { ok: Boolean(res?.data), pqcSealed: Boolean(pqcEnvelope) };
}
