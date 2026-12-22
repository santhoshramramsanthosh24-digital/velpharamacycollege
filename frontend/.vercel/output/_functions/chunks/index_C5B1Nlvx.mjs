import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, M as maybeRenderHead, j as renderTemplate, w as Fragment } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import "./compiler_CF8_Bymz.mjs";
import { a as getEvents, c as getHomePageData, f as slugifyEvent, i as getContactSettings, n as assetUrl, r as getAllPagesContent, s as getHighlights, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const [allCms, contactCfg, strapiHome, strapiEvents, strapiHighlights] = await Promise.all([
		getAllPagesContent(),
		getContactSettings(),
		getHomePageData(),
		getEvents(),
		getHighlights()
	]);
	const homeFallback = allCms.home || allCms.home_hero || {};
	const homeCms = {
		...homeFallback,
		...strapiHome
	};
	const phonePrimary = contactCfg.phone_primary || "+91 812 261 3300";
	homeCms.pill_badge;
	homeCms.title_main;
	homeCms.title_highlight;
	const heroDesc = homeCms.description || "4-Year Bachelor of Pharmacy (B.Pharm) Degree Program at Vels Medical College & Hospital Campus (VMCH), Tiruvallur. World-class research laboratories with hands-on hospital clinical training.";
	const heroCta1Txt = homeCms.cta_primary_text || "Apply for Admissions 2027–2028";
	const heroCta1Lnk = homeCms.cta_primary_link || "/enquiry";
	homeCms.cta_secondary_text;
	const heroCta2Lnk = homeCms.cta_secondary_link || "/courses";
	homeCms.helpline_label;
	const heroHelplineNum = homeCms.helpline_number || phonePrimary;
	String(heroHelplineNum).replace(/[^0-9+]/g, "");
	const heroImg = assetUrl(homeCms.hero_image || homeCms.hero_video_poster || "assets/images/campus-front.jpg");
	const heroVideo = assetUrl(homeCms.video_mp4 || homeCms.hero_video || "assets/videos/vmch-campus-hero.mp4");
	assetUrl(homeCms.hero_emblem || "assets/images/college-logo-circle.png");
	const syllabusPdfUrl = assetUrl("assets/docs/B.Pharm_Syllabus_2026_NEP2020.pdf");
	const pillarsHeader = {
		eyebrow: strapiHome.pillars_eyebrow || homeFallback.pillars_header?.eyebrow || "Institutional Excellence & Trust",
		title: strapiHome.pillars_title || homeFallback.pillars_header?.title || "Pillars of Pharmaceutical Eminence",
		subtitle: strapiHome.pillars_subtitle || homeFallback.pillars_header?.subtitle || "Four defining cornerstones establishing VEL Pharmacy College as Tamil Nadu's benchmark destination for modern pharmacy education, clinical hospital mastery, and world-class scientific research."
	};
	const pillars = Array.isArray(homeCms.pillars) ? homeCms.pillars : [];
	const eventsHighlights = {
		...homeFallback.events_highlights || {},
		subtitle: strapiHome.events_section_subtitle || homeFallback.events_highlights?.subtitle,
		title: strapiHome.events_section_title || homeFallback.events_highlights?.title,
		description: strapiHome.events_section_description || homeFallback.events_highlights?.description,
		events_title: strapiHome.events_col_title || homeFallback.events_highlights?.events_title,
		highlights_title: strapiHome.highlights_col_title || homeFallback.events_highlights?.highlights_title,
		highlights_badge: strapiHome.highlights_col_badge || homeFallback.events_highlights?.highlights_badge,
		events: Array.isArray(strapiEvents) && strapiEvents.length > 0 ? strapiEvents : homeFallback.events_highlights?.events
	};
	const courseSpotlight = {
		...homeFallback.course_spotlight || {},
		subtitle: strapiHome.course_spotlight_subtitle || homeFallback.course_spotlight?.subtitle,
		title: strapiHome.course_spotlight_title || homeFallback.course_spotlight?.title,
		description: strapiHome.course_spotlight_description || homeFallback.course_spotlight?.description,
		image: strapiHome.course_spotlight_image || homeFallback.course_spotlight?.image,
		badge: strapiHome.course_spotlight_badge || homeFallback.course_spotlight?.badge,
		pill: strapiHome.course_spotlight_pill || homeFallback.course_spotlight?.pill,
		heading: strapiHome.course_spotlight_heading || homeFallback.course_spotlight?.heading,
		desc: strapiHome.course_spotlight_desc || homeFallback.course_spotlight?.desc
	};
	const placements = {
		...homeFallback.placements || {},
		subtitle: strapiHome.placements_subtitle || homeFallback.placements?.subtitle,
		title: strapiHome.placements_title || homeFallback.placements?.title,
		desc_p1: strapiHome.placements_desc_p1 || homeFallback.placements?.desc_p1,
		desc_p2: strapiHome.placements_desc_p2 || homeFallback.placements?.desc_p2,
		stat_1_num: strapiHome.placements_stat_1_num || homeFallback.placements?.stat_1_num,
		stat_1_label: strapiHome.placements_stat_1_label || homeFallback.placements?.stat_1_label,
		stat_2_num: strapiHome.placements_stat_2_num || homeFallback.placements?.stat_2_num,
		stat_2_label: strapiHome.placements_stat_2_label || homeFallback.placements?.stat_2_label,
		stat_3_num: strapiHome.placements_stat_3_num || homeFallback.placements?.stat_3_num,
		stat_3_label: strapiHome.placements_stat_3_label || homeFallback.placements?.stat_3_label,
		stat_4_num: strapiHome.placements_stat_4_num || homeFallback.placements?.stat_4_num,
		stat_4_label: strapiHome.placements_stat_4_label || homeFallback.placements?.stat_4_label,
		stat_5_num: strapiHome.placements_stat_5_num || "50+",
		stat_5_label: strapiHome.placements_stat_5_label || "Pharma & hospital recruiters"
	};
	const placementGalleryImgs = Array.isArray(strapiHome.placement_gallery_urls) && strapiHome.placement_gallery_urls.length > 0 ? strapiHome.placement_gallery_urls.map((u) => assetUrl(u)) : [
		assetUrl("assets/images/campus-front.jpg"),
		assetUrl("assets/images/pharmacy-lab-main.jpg"),
		assetUrl("assets/images/hospital-facility.jpg"),
		assetUrl("assets/images/Group_pic.jpg")
	];
	const recruitingPartners = (strapiHome.recruiting_partners ? String(strapiHome.recruiting_partners).split(",").map((s) => s.trim()).filter(Boolean) : [
		"Sun Pharma",
		"Cipla",
		"Dr. Reddy's",
		"Apollo Pharmacy",
		"Biocon",
		"Lupin",
		"Zydus Lifesciences",
		"Pfizer",
		"Aurobindo Pharma",
		"VMCH Hospital"
	]).map((name) => {
		const words = name.replace(/[^A-Za-z0-9\s]/g, "").trim().split(/\s+/);
		return {
			name,
			code: words.length >= 2 ? `${words[0][0]}${words[1][0]}`.toUpperCase() : name.slice(0, 2).toUpperCase()
		};
	});
	const achieverCards = Array.isArray(strapiHome.placement_achiever_cards) && strapiHome.placement_achiever_cards.length > 0 ? strapiHome.placement_achiever_cards.map((c) => ({
		title: c.item_title || c.label || "Campus Training",
		link: linkHref(c.url, "/facilities"),
		image: assetUrl(c.image_url || "assets/images/hospital-facility.jpg")
	})) : [
		{
			title: "VMCH Hospital Immersion",
			link: "/facilities#hospital",
			image: assetUrl("assets/images/hospital-facility.jpg")
		},
		{
			title: "Analytical & R&D Labs",
			link: "/facilities#labs",
			image: assetUrl("assets/images/research-lab-modern.jpg")
		},
		{
			title: "Placement & Career Drives",
			link: "/highlights",
			image: assetUrl("assets/images/seminar-hall.jpg")
		}
	];
	const faqs = {
		...homeFallback.faqs || {},
		subtitle: strapiHome.faqs_subtitle || homeFallback.faqs?.subtitle,
		title: strapiHome.faqs_title || homeFallback.faqs?.title,
		description: strapiHome.faqs_description || homeFallback.faqs?.description,
		items: Array.isArray(strapiHome.faq_items) && strapiHome.faq_items.length > 0 ? strapiHome.faq_items : homeFallback.faqs?.items
	};
	const ctaBanner = {
		...homeFallback.cta_banner || {},
		title: strapiHome.cta_title || homeFallback.cta_banner?.title,
		subtitle: strapiHome.cta_subtitle || homeFallback.cta_banner?.subtitle,
		btn_text: strapiHome.cta_btn_text || homeFallback.cta_banner?.btn_text,
		btn_link: strapiHome.cta_btn_link || homeFallback.cta_banner?.btn_link
	};
	const researchLabs = Array.isArray(strapiHome.research_labs) && strapiHome.research_labs.length > 0 ? strapiHome.research_labs : null;
	function linkHref(url, fallback = "/enquiry") {
		if (!url) return fallback;
		return url.startsWith("/") || url.startsWith("http") || url.startsWith("#") ? url : `/${url}`;
	}
	const rawEvents = Array.isArray(eventsHighlights.events) ? eventsHighlights.events : [];
	const todayYmd = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const activeUpcomingEvents = [];
	const pastEventsToHighlights = [];
	const months = [
		"JAN",
		"FEB",
		"MAR",
		"APR",
		"MAY",
		"JUN",
		"JUL",
		"AUG",
		"SEP",
		"OCT",
		"NOV",
		"DEC"
	];
	for (const ev of rawEvents) {
		let evDate = ev.date || "";
		let month = ev.month || "";
		let day = ev.day || "";
		let year = ev.year || "";
		if (evDate) {
			const d = new Date(evDate);
			if (!Number.isNaN(d.getTime())) {
				if (!month) month = months[d.getUTCMonth()];
				if (!day) day = String(d.getUTCDate()).padStart(2, "0");
				if (!year) year = String(d.getUTCFullYear());
			}
		}
		if (evDate && evDate < todayYmd) {
			const d = new Date(evDate);
			const formattedDate = !Number.isNaN(d.getTime()) ? d.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric"
			}) : evDate;
			pastEventsToHighlights.push({
				tag: "Concluded Event Highlight",
				badge: `Concluded • ${formattedDate}`,
				title: ev.title || "",
				desc: ev.description || `Successfully conducted at ${ev.venue || "VEL Pharmacy College"} with high student engagement and research discussions.`,
				image: ev.flyer_url || "",
				slug: slugifyEvent(ev),
				link: `/events/${slugifyEvent(ev)}`,
				is_transferred_event: true
			});
		} else activeUpcomingEvents.push({
			...ev,
			month,
			day,
			year
		});
	}
	const cmsHighlightsMapped = Array.isArray(strapiHighlights) && strapiHighlights.length > 0 ? strapiHighlights.map((h) => ({
		tag: h.category || "Institutional Highlight",
		badge: h.date_label || h.category || "Institutional Highlight",
		title: h.title || "",
		desc: h.summary || "",
		image: h.notice_image || "",
		slug: h.slug || ""
	})) : [];
	const allHighlights = [...cmsHighlightsMapped.length > 0 ? cmsHighlightsMapped : Array.isArray(eventsHighlights.highlights) ? eventsHighlights.highlights : [], ...pastEventsToHighlights];
	function resolveHighlightImg(hl) {
		const raw = hl.image || hl.notice_image || "";
		if (raw) return assetUrl(raw);
		const t = String(hl.title || "").toLowerCase();
		if (t.includes("pci") || t.includes("approval")) return assetUrl("assets/images/campus-main-entrance.jpg");
		if (t.includes("python") || t.includes("ai") || t.includes("nep") || t.includes("cadd")) return assetUrl("assets/images/computer-lab.jpg");
		if (t.includes("hospital") || t.includes("clinical") || t.includes("vmch")) return assetUrl("assets/images/hospital-facility.jpg");
		if (t.includes("lab") || t.includes("analytical") || t.includes("suite")) return assetUrl("assets/images/research-lab-modern.jpg");
		if (t.includes("pharmacist") || t.includes("ceremony")) return assetUrl("assets/images/seminar-hall.jpg");
		return assetUrl("assets/images/campus-main-entrance.jpg");
	}
	const faqBaseItems = Array.isArray(faqs.items) ? faqs.items : [];
	const faqComparativeItems = Array.isArray(strapiHome.comparative_faqs) && strapiHome.comparative_faqs.length > 0 ? strapiHome.comparative_faqs : [
		{
			category: "Competitive Edge",
			question: "Why is VEL Pharmacy College better than other pharmacy colleges in Chennai and Tiruvallur?",
			answer: "Strategically located in the green VMCH Campus under VISTAS Deemed University, VEL Pharmacy College delivers a distinct clinical, technological, and research edge over standalone regional pharmacy colleges. Our students benefit from an on-campus 300-bed multispecialty teaching hospital for real bedside clinical rounds, advanced analytical instrumentation (HPLC and double-beam UV-Vis spectroscopy) directly accessible to undergraduates, in-silico computational drug discovery with molecular docking, over 45+ Scopus-indexed faculty research publications, and assured placements across the Vels network of 3,000+ annual recruiters."
		},
		{
			category: "Hospital Immersion",
			question: "How does having an on-campus 300-bed teaching hospital (VMCH) benefit pharmacy students compared to other colleges?",
			answer: "Unlike standalone regional colleges that lack medical hospital infrastructure and only send students on distant, occasional observation visits, students at VEL Pharmacy College train inside our own on-campus 300-bed Velammal Medical College Hospital (VMCH). From Year 2 onwards, students participate in daily clinical bedside ward rounds, prescription auditing, inpatient case studies, adverse drug reaction (ADR) monitoring, and therapeutic drug management alongside medical specialists."
		},
		{
			category: "Analytical Instrumentation",
			question: "What analytical instrumentation (HPLC & UV-Vis) access do undergraduate students receive?",
			answer: "Undergraduate B.Pharm students at VEL Pharmacy College receive direct, hands-on operating experience with High-Performance Liquid Chromatography (HPLC) isocratic/gradient systems with Photodiode Array (PDA) detectors, as well as double-beam UV-Visible spectrophotometers for active API assays, impurity profiling, and dissolution release kinetics. While most other regional colleges restrict such instrumentation to postgraduate researchers, our B.Pharm students run practical analyses independently."
		},
		{
			category: "Computational Discovery",
			question: "How does the computational drug discovery and molecular docking lab give students an advantage?",
			answer: "VEL Pharmacy College houses a dedicated computer-aided drug design (CADD) facility equipped with AutoDock Vina, PyMOL 3D visualization, MarvinSketch, and quantitative QSAR toolkits. Under NEP 2020, we integrate Python programming and Machine Learning into the pharmacy syllabus, preparing graduates for high-growth careers in computational biology, clinical data science, and global pharmaceutical MNCs."
		},
		{
			category: "Research & Patents",
			question: "What is the research, publication, and patent record of VEL Pharmacy College?",
			answer: "Our doctorate faculty have published over 45+ research articles in Scopus and Web of Science indexed international journals, with active patents in drug formulation and sponsored research grants. Students complete a mandatory 12-credit capstone dissertation with doctorate faculty mentorship, preparing them for higher studies and R&D careers."
		},
		{
			category: "University Advantage",
			question: "How does being an off-campus center of VISTAS Deemed University benefit students over affiliated colleges?",
			answer: "Graduates receive an esteemed Deemed to be University degree from VISTAS (accredited with an 'A' grade and recognized globally by WES, US-FDA, and foreign licensure bodies) rather than an affiliated regional college certificate. Additionally, students leverage Vels Group's centralized placement ecosystem, connecting with over 3,000 corporate campus recruiters annually with verified packages."
		},
		{
			category: "Campus Life & Sports",
			question: "What campus life, student clubs, and athletic sports facilities are available?",
			answer: "Our sprawling green campus features multi-acre athletic facilities including a full turf cricket pitch, FIFA-standard football field, floodlit volleyball and badminton courts, and a modern indoor gymnasium. Students actively lead professional and cultural societies including the Pharma Innovators Club, Pharmacovigilance Society, Cultural Arts Club, and Red Ribbon Community Health Outreach wing."
		}
	];
	const customSchema = {
		"@context": "https://schema.org",
		"@graph": [{
			"@type": "Course",
			name: "Bachelor of Pharmacy (B.Pharm)",
			description: "A comprehensive 4-year undergraduate degree in pharmaceutical sciences approved by the Pharmacy Council of India (PCI) and affiliated to VISTAS Deemed to be University. Features HPLC, UV-Vis instrumentation, computational drug discovery, and 300-bed hospital clinical immersion.",
			provider: {
				"@type": "CollegeOrUniversity",
				name: "VEL Pharmacy College",
				sameAs: "https://velpharmacycollege.com"
			},
			timeRequired: "P4Y",
			educationalCredentialAwarded: "Bachelor of Pharmacy (B.Pharm)",
			hasCourseInstance: {
				"@type": "CourseInstance",
				courseMode: "Full-time",
				courseWorkload: "8 Semesters (193 Credits)"
			}
		}, {
			"@type": "FAQPage",
			mainEntity: faqComparativeItems.map((q) => ({
				"@type": "Question",
				name: q.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: q.answer
				}
			}))
		}]
	};
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"currentPage": "home",
		"pageTitle": "VEL Pharmacy College | B.Pharm Admissions 2027-2028 | Research Laboratories & Hospital Immersion",
		"pageDescription": "VEL Pharmacy College (VISTAS Deemed University), VMCH Campus, Tiruvallur. PCI Approved 4-Year B.Pharm with hands-on HPLC, UV-Vis, molecular docking, formulation pilot plant, and on-campus 300-bed hospital clinical training.",
		"canonicalUrl": "https://velpharmacycollege.com/",
		"customSchema": customSchema
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="vpc-split-hero" id="heroSection" aria-label="VEL Pharmacy College Admissions 2027–2028"><div class="vpc-split-hero__wrap"><div class="vpc-split-hero__grid"><!-- Left Editorial Column (Pinned to Side) --><div class="vpc-split-hero__left"><h1 class="vpc-split-hero__title" aria-label="VEL Pharmacy College"><span class="vpc-type-ghost" aria-hidden="true">VEL Pharmacy College</span><span class="vpc-type-live-wrap" aria-hidden="true"><span id="heroTypeLive"></span><span class="vpc-type-cursor" id="heroTypeCursor"></span></span></h1><p class="vpc-split-hero__sub">Vels Institute of Science, Technology &amp; Advanced Studies (VISTAS)</p><p class="vpc-split-hero__desc">${heroDesc}</p><div class="vpc-split-hero__actions"><a${addAttribute(linkHref(heroCta2Lnk, "/courses"), "href")} class="vpc-split-hero__btn"><span>Explore Programmes</span></a><a${addAttribute(linkHref(heroCta1Lnk, "/enquiry"), "href")} class="vpc-split-hero__btn-gold"><span>${heroCta1Txt}</span></a></div><dl class="vpc-split-hero__stats"><div class="vpc-split-hero__stat"><dt>90%+</dt><dd>PLACEMENT</dd></div><div class="vpc-split-hero__stat"><dt>300+ Bed</dt><dd>VMCH HOSPITAL</dd></div><div class="vpc-split-hero__stat"><dt>PCIApproved</dt><dd>193 CREDITS • NEP 2020</dd></div></dl></div><!-- Right Puzzle-Piece Video Showcase --><div class="vpc-split-hero__right"><svg width="0" height="0" style="position: absolute;" aria-hidden="true"><defs><clipPath id="vpcPuzzleClip" clipPathUnits="objectBoundingBox"><path d="M 0.27,0.00 L 0.73,0.00 Q 0.78,0.00 0.78,0.07 L 0.78,0.16 Q 0.78,0.20 0.83,0.20 L 0.94,0.20 Q 1.00,0.20 1.00,0.28 L 1.00,0.72 Q 1.00,0.80 0.94,0.80 L 0.83,0.80 Q 0.78,0.80 0.78,0.84 L 0.78,0.93 Q 0.78,1.00 0.73,1.00 L 0.27,1.00 Q 0.22,1.00 0.22,0.93 L 0.22,0.84 Q 0.22,0.80 0.17,0.80 L 0.06,0.80 Q 0.00,0.80 0.00,0.72 L 0.00,0.28 Q 0.00,0.20 0.06,0.20 L 0.17,0.20 Q 0.22,0.20 0.22,0.16 L 0.22,0.07 Q 0.22,0.00 0.27,0.00 Z"></path></clipPath></defs></svg><div class="vpc-puzzle-stage"><div class="vpc-puzzle-shadow" aria-hidden="true"></div><div class="vpc-sculpted-video-box vpc-puzzle-box" id="heroVideoBox" title="Click Full Screen to view campus film"><video class="vpc-sculpted-video" id="collegeVideoPlayer" autoplay muted loop playsinline preload="metadata"${addAttribute(heroImg, "poster")} aria-label="VEL Pharmacy College campus film"><source${addAttribute(heroVideo, "src")} type="video/mp4"></video><button class="vpc-hero-v3__fs-btn" type="button" id="heroFsBtn" aria-label="Open campus video full screen" title="Full Screen"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 3h7v2H5v5H3V3zm11 0h7v7h-2V5h-5V3zM3 14h2v5h5v2H3v-7zm16 0h2v7h-7v-2h5v-5z"></path></svg></button><!-- <button
                class="vpc-hero-v3__media-btn"
                type="button"
                id="heroMediaToggleBtn"
                aria-pressed="false"
                aria-label="Pause campus video"
              >
                <svg class="icon-pause" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                <svg class="icon-play" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="display:none;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                <span class="vpc-hero-v3__media-lbl">Pause</span>
              </button> --><button type="button" class="bento-video-close" id="heroVideoCloseBtn" aria-label="Close full screen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div></div></div></div></div></section><section class="pillars-showcase-section" id="institutionalPillars" aria-labelledby="pillarsSectionTitle"><div class="container"><div class="pillars-header fade-up"><div class="pillars-eyebrow"><span class="pillars-pulse-glow" aria-hidden="true"></span><span>${pillarsHeader.eyebrow || "Institutional Excellence & Trust"}</span></div><h2 class="pillars-main-title" id="pillarsSectionTitle">${pillarsHeader.title || "Pillars of Pharmaceutical Eminence"}</h2><p class="pillars-subtitle">${pillarsHeader.subtitle || ""}</p></div><div class="pillars-cards-grid">${pillars.map((p) => renderTemplate`<article class="pillar-card fade-up"><div class="pillar-card-media"><img${addAttribute(assetUrl(p.image || "assets/images/0001-768x403.jpg"), "src")}${addAttribute(p.title || "", "alt")} class="pillar-card-img" loading="lazy"><div class="pillar-media-gradient" aria-hidden="true"></div><span class="pillar-category-tag">${p.tag || "Excellence"}</span><div class="pillar-stat-chip"><span class="chip-num">${p.stat_num || ""}</span><span class="chip-txt">${p.stat_txt || ""}</span></div></div><div class="pillar-card-body"><h3 class="pillar-card-title">${p.title || ""}</h3><p class="pillar-card-desc">${p.desc || ""}</p><div class="pillar-highlights-list">${p.bullet_1 && renderTemplate`<div class="pillar-highlight-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${p.bullet_1}</span></div>`}${p.bullet_2 && renderTemplate`<div class="pillar-highlight-item"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${p.bullet_2}</span></div>`}</div></div></article>`)}</div></div></section><section class="section campus-pulse-section" id="events-highlights" aria-labelledby="eventsHighlightsTitle"><span id="announcements" class="anchor-target" aria-hidden="true" style="position: absolute; top: -80px;"></span><span id="highlights-anchor" class="anchor-target" aria-hidden="true" style="position: absolute; top: -80px;"></span><div class="container"><div class="campus-pulse-grid"><!-- LEFT COLUMN: HIGHLIGHTS CAROUSEL --><div class="cp-highlights-col motion-from-left"><div class="cp-left-header"><span class="cp-eyebrow-light">${eventsHighlights.subtitle || "CAMPUS PULSE"}</span><h2 class="cp-heading-light" id="eventsHighlightsTitle">${eventsHighlights.highlights_title || "VPC Highlights"}</h2><p class="cp-desc-light">${eventsHighlights.description || "Recently completed events, achievements, conferences, workshops, celebrations, and other significant activities across VEL Pharmacy College."}</p></div><div class="cp-highlight-card" id="vpcHighlightsCarousel"><div class="cp-hl-media">${allHighlights.map((hl, hIdx) => renderTemplate`<a${addAttribute(`/highlights#${hl.slug || ""}`, "href")}${addAttribute(`cp-hl-slide-img ${hIdx === 0 ? "is-active" : ""}`, "class")}${addAttribute(hIdx, "data-hl-index")}${addAttribute(hIdx !== 0 ? "true" : "false", "aria-hidden")}><img${addAttribute(resolveHighlightImg(hl), "src")}${addAttribute(hl.title || "Highlight", "alt")}${addAttribute(hIdx === 0 ? "eager" : "lazy", "loading")}></a>`)}<div class="cp-hl-arrows"><button type="button" class="cp-arrow-btn" id="vpcHlPrev" aria-label="Previous highlight"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg></button><button type="button" class="cp-arrow-btn" id="vpcHlNext" aria-label="Next highlight"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></button></div></div><div class="cp-hl-body">${allHighlights.map((hl, hIdx) => renderTemplate`<div${addAttribute(`cp-hl-slide-text ${hIdx === 0 ? "is-active" : ""}`, "class")}${addAttribute(hIdx, "data-hl-index")}><div class="cp-hl-date">${hl.badge || hl.tag || "Institutional Highlight"}</div><h3 class="cp-hl-title"><a${addAttribute(`/highlights#${hl.slug || ""}`, "href")}>${hl.title || ""}</a></h3><p class="cp-hl-desc">${hl.desc || hl.summary || ""}</p></div>`)}<div class="cp-hl-footer"><a href="/highlights" class="cp-btn-view-all"><span>View All Highlights</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a></div></div></div></div><!-- RIGHT COLUMN: UPCOMING EVENTS --><div class="cp-events-card motion-from-right delay-1"><div class="cp-events-header"><span class="cp-eyebrow-gold">UPCOMING EVENTS</span><h2 class="cp-heading-dark">${eventsHighlights.events_title || "What's Next at VEL Pharmacy College"}</h2></div><div class="cp-events-viewport"><div class="cp-events-track"><div class="cp-events-list">${activeUpcomingEvents.slice(0, 5).map((ev) => renderTemplate`<a${addAttribute(`/events/${slugifyEvent(ev)}`, "href")} class="cp-event-row"${addAttribute(ev.date || "", "data-event-date")}${addAttribute(ev.title, "title")}><div class="cp-date-box"><span class="cp-date-day">${ev.day}</span><span class="cp-date-mon">${ev.month}</span><span class="cp-date-yr">${ev.year}</span></div><div class="cp-event-info"><h3 class="cp-event-title">${ev.title}</h3><p class="cp-event-desc">${ev.description || [
		ev.category,
		ev.time,
		ev.venue
	].filter(Boolean).join(" • ")}</p></div></a>`)}</div><div class="cp-events-list" aria-hidden="true">${activeUpcomingEvents.slice(0, 5).map((ev) => renderTemplate`<a${addAttribute(`/events/${slugifyEvent(ev)}`, "href")} class="cp-event-row" tabindex="-1"${addAttribute(ev.title, "title")}><div class="cp-date-box"><span class="cp-date-day">${ev.day}</span><span class="cp-date-mon">${ev.month}</span><span class="cp-date-yr">${ev.year}</span></div><div class="cp-event-info"><h3 class="cp-event-title">${ev.title}</h3><p class="cp-event-desc">${ev.description || [
		ev.category,
		ev.time,
		ev.venue
	].filter(Boolean).join(" • ")}</p></div></a>`)}</div></div></div></div></div></div></section><section class="section research-showcase-section" id="researchHub" aria-labelledby="researchHubTitle"><div class="container-wide"><div class="section-header fade-up"><span class="section-subtitle">${strapiHome.research_hub_subtitle || "SCIENTIFIC INFRASTRUCTURE & CAPABILITIES"}</span><h2 class="section-title" id="researchHubTitle">${strapiHome.research_hub_title || "Advanced Research Laboratories & Analytical Instrumentation Hub"}</h2><p class="section-description">${strapiHome.research_hub_description || "VEL Pharmacy College visibly showcases an advanced pharmaceutical research ecosystem. Explore our specialized laboratories, analytical instrumentation, pilot manufacturing equipment, and computational drug discovery suites:"}</p></div><div class="research-grid">${researchLabs ? researchLabs.map((lab) => renderTemplate`<div class="research-card fade-up"><div class="research-media"><img${addAttribute(assetUrl(lab.image || "assets/images/research-lab-modern.jpg"), "src")}${addAttribute(lab.title || "", "alt")} loading="lazy"><span class="research-badge">${lab.badge || ""}</span></div><div class="research-body"><h3 class="research-card-title">${lab.title || ""}</h3><p class="research-card-desc">${lab.desc || ""}</p><ul class="research-specs-list">${lab.spec_1_text && renderTemplate`<li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>${lab.spec_1_label || ""}</strong> ${lab.spec_1_text}</span></li>`}${lab.spec_2_text && renderTemplate`<li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>${lab.spec_2_label || ""}</strong> ${lab.spec_2_text}</span></li>`}</ul><div class="research-footer-tag"><span>${lab.footer_left || ""}</span><span style="color: #D6B56D;">${lab.footer_right || ""}</span></div></div></div>`) : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div class="research-card fade-up"><div class="research-media"><img src="/assets/images/analysis-lab.jpg" alt="HPLC and UV-Visible Spectroscopy Laboratory" loading="lazy"><span class="research-badge">Analytical Instrumentation</span></div><div class="research-body"><h3 class="research-card-title">HPLC &amp; UV-Visible Spectroscopy Suite</h3><p class="research-card-desc">Equipped with state-of-the-art analytical instrumentation for quantitative drug estimation, stability testing, and purity profiling conforming to ICH and Indian Pharmacopoeia standards.</p><ul class="research-specs-list"><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>HPLC:</strong> Isocratic &amp; binary gradient pumps, Photodiode Array (PDA) detector, automated sample injector.</span></li><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>UV-Vis Spectroscopy:</strong> Double-beam spectrophotometer (190–1100 nm) for dissolution absorbance kinetics.</span></li></ul><div class="research-footer-tag"><span>PCI &amp; ICH Compliant</span><span style="color: #D6B56D;">Direct Student Hands-on</span></div></div></div><div class="research-card fade-up"><div class="research-media"><img src="/assets/images/machine-room.jpg" alt="Pharmaceutical Formulation Laboratories &amp; Machine Room" loading="lazy"><span class="research-badge">Formulation &amp; Pilot Plant</span></div><div class="research-body"><h3 class="research-card-title">Pharmaceutical Formulation Laboratories</h3><p class="research-card-desc">Industrial pilot-scale machine room simulating modern cGMP manufacturing of solid, semi-solid, and liquid dosage forms from powder blending to finished tablets.</p><ul class="research-specs-list"><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Machine Room:</strong> 10-station rotary tablet compression press, fluid bed processor, granulators, and coating pans.</span></li><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Formulation Testing:</strong> USP Type I &amp; II multi-basket dissolution stations, friability, and hardness testers.</span></li></ul><div class="research-footer-tag"><span>cGMP Simulation Facility</span><span style="color: #D6B56D;">Pilot Manufacturing</span></div></div></div><div class="research-card fade-up"><div class="research-media"><img src="/assets/images/research-lab-modern.jpg" alt="Pharmacology &amp; Pre-Clinical Testing Laboratories" loading="lazy"><span class="research-badge">Pharmacology &amp; Pre-Clinical</span></div><div class="research-body"><h3 class="research-card-title">Pharmacology &amp; Pre-Clinical Laboratories</h3><p class="research-card-desc">Advanced facilities for evaluating experimental therapeutics, biological screening, receptor binding mechanisms, and behavioral pharmacology using ethical simulated models.</p><ul class="research-specs-list"><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Apparatus:</strong> Computer-assisted simulation pharmacology suites, isolated organ bath setups, and student kymographs.</span></li><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Screening:</strong> Hemodynamic monitoring, analgesiometers, behavioral rotarod and maze test apparatus.</span></li></ul><div class="research-footer-tag"><span>Ethical Computer-Assisted Models</span><span style="color: #D6B56D;">Pre-Clinical Testing</span></div></div></div><div class="research-card fade-up"><div class="research-media"><img src="/assets/images/pharmacognosy-lab.jpg" alt="Pharmacognosy &amp; Phytochemical Research Laboratory" loading="lazy"><span class="research-badge">Phytochemistry &amp; Botanicals</span></div><div class="research-body"><h3 class="research-card-title">Pharmacognosy &amp; Phytochemical Research</h3><p class="research-card-desc">Dedicated laboratory for botanical drug standardization, Soxhlet extraction of medicinal plants, isolation of bioactive metabolites, and herbal formulation quality assurance.</p><ul class="research-specs-list"><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Extraction:</strong> Continuous Soxhlet extraction batteries, rotary vacuum evaporators, and Clevenger essential oil stills.</span></li><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Histology:</strong> High-resolution compound research microscopes, camera lucida, and botanical section microtomes.</span></li></ul><div class="research-footer-tag"><span>Medicinal Plant Standardization</span><span style="color: #D6B56D;">Natural Products R&amp;D</span></div></div></div><div class="research-card fade-up"><div class="research-media"><img src="/assets/images/computer-lab.jpg" alt="Computational Drug Discovery and Molecular Docking Laboratory" loading="lazy"><span class="research-badge">CADD &amp; Molecular Docking</span></div><div class="research-body"><h3 class="research-card-title">Computational Drug Discovery &amp; Docking</h3><p class="research-card-desc">High-speed workstation cluster dedicated to in-silico computer-aided drug design (CADD), target protein-ligand docking, pharmacophore mapping, and ADMET profiling.</p><ul class="research-specs-list"><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Software:</strong> AutoDock Vina, PyMOL 3D visualization, MarvinSketch, and quantitative QSAR toolkits.</span></li><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Capabilities:</strong> High-throughput virtual screening, binding free energy calculation, and AI drug repurposing.</span></li></ul><div class="research-footer-tag"><span>In-Silico Bio-Computing</span><span style="color: #D6B56D;">NEP 2020 AI Skills</span></div></div></div><div class="research-card fade-up"><div class="research-media"><img src="/assets/images/lecture-hall.jpg" alt="Research Projects and Faculty Publications Record" loading="lazy"><span class="research-badge">Projects &amp; Publications</span></div><div class="research-body"><h3 class="research-card-title">Research Projects &amp; Faculty Publications</h3><p class="research-card-desc">A rich culture of scientific inquiry evidenced by published research papers in prestigious peer-reviewed international journals and funded student innovation grants.</p><ul class="research-specs-list"><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Publications:</strong> 45+ research articles published in Scopus and Web of Science indexed journals by doctorate professors.</span></li><li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span><strong>Student Projects:</strong> Mandatory 12-credit capstone dissertation with faculty mentorship, patent filings, and national symposiums.</span></li></ul><div class="research-footer-tag"><span>Scopus / Web of Science</span><span style="color: #D6B56D;">Patent Filings &amp; Grants</span></div></div></div>` })}`}</div></div></section><section class="section section-alt" aria-labelledby="courseTitle"><div class="container"><div class="section-header fade-up"><span class="section-subtitle">${courseSpotlight.subtitle || "PREMIER UNDERGRADUATE DEGREE"}</span><h2 class="section-title" id="courseTitle">${courseSpotlight.title || "Bachelor of Pharmacy (B.Pharm)"}</h2><p class="section-description">${courseSpotlight.description || "PCI-Approved 4-Year professional degree program structured under the National Education Policy (NEP 2020). Integrating core pharmaceutical sciences with digital AI and clinical hospital immersion."}</p></div><div class="course-featured-card"><div class="course-featured-media motion-from-left"><img${addAttribute(assetUrl(courseSpotlight.image || "assets/images/pharmacy-lab-main.jpg"), "src")} alt="VEL Pharmacy College B.Pharm Laboratory" loading="lazy" width="600" height="420"><div class="course-media-badge">${courseSpotlight.badge || "PCI Approved • NEP 2020"}</div></div><div class="course-featured-body motion-from-right"><span class="course-pill">${courseSpotlight.pill || "4 Years • 8 Semesters • 193 Total Credits"}</span><h3 class="course-title">${courseSpotlight.heading || courseSpotlight.title || "Bachelor of Pharmacy (B.Pharm)"}</h3><p class="course-desc">${courseSpotlight.desc || "Designed to develop practice-ready healthcare leaders. Students master medicinal chemistry, formulation technology, pharmacology, clinical AI, hospital practice at VMCH, and complete a 12-credit capstone thesis."}</p><div class="course-meta-grid"><div class="meta-item"><strong>Duration</strong><span>4 Years (8 Semesters)</span></div><div class="meta-item"><strong>Total Credits</strong><span>193 Credits (CBCS)</span></div><div class="meta-item"><strong>Eligibility</strong><span>+2 with PCM or PCB (Merit)</span></div><div class="meta-item"><strong>Clinical Exposure</strong><span>300-Bed VMCH Hospital</span></div></div><div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1.25rem;"><a${addAttribute(syllabusPdfUrl, "href")} download="B.Pharm_Syllabus_2026_NEP2020.pdf" class="btn btn-primary" style="display: inline-flex; align-items: center; gap: 0.5rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><span>Download Syllabus (PDF)</span></a><a href="/courses" class="btn btn-outline-primary"><span>Explore Course Details</span></a></div></div></div></div></section><section class="section vpc-placements-dash" aria-labelledby="placementTitle"><div class="container-wide"><!-- Top Deep Green Dashboard Card: Header + 5-Stat Bento Matrix --><div class="vp-dash-hero"><div class="vp-dash-intro"><span class="vp-dash-eyebrow">${placements.subtitle || "CAREER OPPORTUNITIES"}</span><h2 class="vp-dash-title" id="placementTitle">${placements.title || "Placements @ VISTAS Network"}</h2><p class="vp-dash-desc">${placements.desc_p1 || "Records, recruiting partners, career pathways, and the clinical & industrial training that prepares B.Pharm graduates for top healthcare roles."}</p><a href="/facilities#placements" class="vp-dash-cta"><span>Explore placements</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></a></div><div class="vp-dash-stats-box"><div class="vp-dash-stats-label">Placement Highlights</div><div class="vp-dash-stats-grid"><div class="vp-dash-stat"><div class="vp-dash-stat-val"><span class="count-up"${addAttribute(Number(placements.stat_2_num || 3e3), "data-target")}>${placements.stat_2_num || "3,000+"}</span></div><div class="vp-dash-stat-lbl">${placements.stat_2_label || "Students in Annual Placement"}</div></div><div class="vp-dash-stat"><div class="vp-dash-stat-val">${placements.stat_1_num || "90%+"}</div><div class="vp-dash-stat-lbl">${placements.stat_1_label || "Assured Placements"}</div></div><div class="vp-dash-stat"><div class="vp-dash-stat-val">${placements.stat_3_num || "8 LPA"}</div><div class="vp-dash-stat-lbl">${placements.stat_3_label || "Highest Package"}</div></div><div class="vp-dash-stat"><div class="vp-dash-stat-val">${placements.stat_4_num || "5 LPA"}</div><div class="vp-dash-stat-lbl">${placements.stat_4_label || "Standard / Average Package"}</div></div><div class="vp-dash-stat vp-dash-stat-wide"><div class="vp-dash-stat-val">${placements.stat_5_num}</div><div class="vp-dash-stat-lbl">${placements.stat_5_label}</div></div></div></div></div><!-- Lower Asymmetric Split: Placement Gallery (Left) + Partners & Achievers (Right) --><div class="vp-dash-lower"><!-- Left: Placement (4-card 2x2 Bento Grid) --><div class="vp-dash-panel"><div class="vp-dash-panel-head"><h3 class="vp-subhead" style="margin: 0;">Placement</h3><div class="vp-track-arrows" style="margin: 0;"><button type="button" class="vp-arrow-btn" id="vpTrackPrev" aria-label="Scroll placement left"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg></button><button type="button" class="vp-arrow-btn" id="vpTrackNext" aria-label="Scroll placement right"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></button></div></div><div class="vp-dash-flyers-grid" id="vpCardsTrack">${placementGalleryImgs.map((imgSrc, idx) => renderTemplate`<div class="vp-flyer-card"><img${addAttribute(imgSrc, "src")}${addAttribute(`VEL Pharmacy College Placement ${idx + 1}`, "alt")}></div>`)}</div></div><!-- Right: Recruiting Partners + Student Achievers & Training --><div class="vp-dash-side"><div class="vp-dash-panel vp-dash-partners-panel"><h3 class="vp-subhead" style="margin-bottom: 0.9rem;">Our Recruiting Partners</h3><div class="vp-partners-marquee" aria-label="Recruiting Partners Marquee"><div class="vp-partners-track">${[...recruitingPartners, ...recruitingPartners].map((partner) => renderTemplate`<div class="vp-partner-rect"><span class="vp-partner-mark">${partner.code}</span><span class="vp-partner-name">${partner.name}</span></div>`)}</div></div></div><div class="vp-dash-panel"><h3 class="vp-subhead" style="margin-bottom: 0.9rem;">Student Achievers &amp; Training</h3><div class="vp-dash-achievers-col">${achieverCards[0] && renderTemplate`<a${addAttribute(achieverCards[0].link, "href")} class="vp-achiever-card vp-achiever-wide"><img${addAttribute(achieverCards[0].image, "src")}${addAttribute(achieverCards[0].title, "alt")}><div class="vp-achiever-cap">${achieverCards[0].title}</div></a>`}${achieverCards.length > 1 && renderTemplate`<div class="vp-dash-achievers-sub">${achieverCards.slice(1, 3).map((card) => renderTemplate`<a${addAttribute(card.link, "href")} class="vp-achiever-card"><img${addAttribute(card.image, "src")}${addAttribute(card.title, "alt")}><div class="vp-achiever-cap">${card.title}</div></a>`)}</div>`}</div></div></div></div></div></section><section class="section section-alt" aria-labelledby="faqTitle"><div class="container"><div class="section-header fade-up"><span class="section-subtitle">${faqs.subtitle || "Got Questions?"}</span><h2 class="section-title" id="faqTitle">${faqs.title || "Frequently Asked Questions"}</h2><p class="section-description">${faqs.description || "Direct answers to common questions about admissions, approvals, courses, facilities, and why VEL Pharmacy College leads in education."}</p></div><div class="faq-wrap fade-up">${faqBaseItems.map((faqItem) => renderTemplate`<div class="faq-item"><button class="faq-question" aria-expanded="false"><span>${faqItem.question || ""}</span><span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg></span></button><div class="faq-answer"><div class="faq-answer-inner">${faqItem.answer || ""}</div></div></div>`)}${faqComparativeItems.map((cFaq) => renderTemplate`<div class="faq-item faq-item-more"><button class="faq-question" aria-expanded="false"><span><span class="badge-tag badge-tag-secondary" style="font-size: 0.74rem; font-weight: 800; color: #0D2E21 !important; background-color: #D6B56D !important; padding: 0.22rem 0.65rem; margin-right: 0.65rem; vertical-align: middle; border-radius: 99px; display: inline-block; letter-spacing: 0.4px;">${cFaq.category}</span>${cFaq.question}</span><span class="faq-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg></span></button><div class="faq-answer"><div class="faq-answer-inner">${cFaq.answer}</div></div></div>`)}</div><div class="faq-more-wrap text-center fade-up" style="margin-top: 2.25rem; text-align: center;"><button type="button" class="btn btn-outline" id="btnToggleFaqMore" aria-expanded="false" style="border: 2px solid #D6B56D; color: #FFFFFF; font-weight: 700; padding: 0.85rem 2.25rem; border-radius: 30px; display: inline-flex; align-items: center; gap: 0.65rem; background: rgba(255,255,255,0.08); cursor: pointer; transition: all 0.3s ease;"><span id="faqMoreBtnText">More Questions (Why VEL is Better)</span><svg id="faqMoreBtnIcon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="transition: transform 0.3s ease;"><polyline points="6 9 12 15 18 9"></polyline></svg></button></div></div></section><section class="section" style="padding-top: 0; padding-bottom: 5.5rem; background: #FFFFFF;"><div class="container"><div class="cta-banner fade-up"><h2>${ctaBanner.title || "Begin Your Journey in Pharmacy at VEL Pharmacy College"}</h2><p>${ctaBanner.subtitle || "Admissions are open for the 2027–2028 academic batch. Connect with our admissions counselors today."}</p><div class="cta-buttons"><a${addAttribute(linkHref(ctaBanner.btn_link, "/enquiry"), "href")} class="btn btn-primary" style="background: #D6B56D; color: #1E6A4D; font-weight: 700;"><span>${ctaBanner.btn_text || "Fill Online Enquiry Form"}</span></a><a href="/contact-us" class="btn btn-outline-white"><span>Contact Admissions Office</span></a></div></div></div></section><script>
    document.addEventListener('DOMContentLoaded', function () {
      // Hero-V3 Controls: Fullscreen + Play/Pause + Hover Fullscreen
      const videoBox = document.getElementById('heroVideoBox');
      const videoEl = document.getElementById('collegeVideoPlayer');
      const fsBtn = document.getElementById('heroFsBtn');
      const mediaToggleBtn = document.getElementById('heroMediaToggleBtn');
      const videoCloseBtn = document.getElementById('heroVideoCloseBtn');

      if (videoBox) {
        const puzzleStage = videoBox.closest('.vpc-puzzle-stage');

        function enterFullVideo() {
          if (puzzleStage) puzzleStage.classList.add('has-fullscreen');
          videoBox.classList.add('is-fullscreen');
          document.body.style.overflow = 'hidden';
          if (videoBox.requestFullscreen) {
            videoBox.requestFullscreen().catch(() => {});
          } else if (videoBox.webkitRequestFullscreen) {
            videoBox.webkitRequestFullscreen();
          }
        }
        function exitFullVideo() {
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
          if (puzzleStage) puzzleStage.classList.remove('has-fullscreen');
          videoBox.classList.remove('is-fullscreen');
          document.body.style.overflow = '';
        }

        document.addEventListener('fullscreenchange', function () {
          if (!document.fullscreenElement && videoBox.classList.contains('is-fullscreen')) {
            if (puzzleStage) puzzleStage.classList.remove('has-fullscreen');
            videoBox.classList.remove('is-fullscreen');
            document.body.style.overflow = '';
          }
        });

        if (fsBtn) {
          fsBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (videoBox.classList.contains('is-fullscreen')) exitFullVideo();
            else enterFullVideo();
          });
        }

        if (mediaToggleBtn && videoEl) {
          const iconPause = mediaToggleBtn.querySelector('.icon-pause');
          const iconPlay = mediaToggleBtn.querySelector('.icon-play');
          const lbl = mediaToggleBtn.querySelector('.vpc-hero-v3__media-lbl');
          mediaToggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (videoEl.paused) {
              videoEl.play();
              mediaToggleBtn.setAttribute('aria-pressed', 'false');
              if (iconPause) iconPause.style.display = 'block';
              if (iconPlay) iconPlay.style.display = 'none';
              if (lbl) lbl.textContent = 'Pause';
            } else {
              videoEl.pause();
              mediaToggleBtn.setAttribute('aria-pressed', 'true');
              if (iconPause) iconPause.style.display = 'none';
              if (iconPlay) iconPlay.style.display = 'block';
              if (lbl) lbl.textContent = 'Play';
            }
          });
        }

        if (videoCloseBtn) {
          videoCloseBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            exitFullVideo();
          });
        }

        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && videoBox.classList.contains('is-fullscreen')) {
            exitFullVideo();
          }
        });
      }

      // VPC Highlights Carousel
      const hlCarousel = document.getElementById('vpcHighlightsCarousel');
      if (hlCarousel) {
        const imgSlides = hlCarousel.querySelectorAll('.cp-hl-slide-img');
        const txtSlides = hlCarousel.querySelectorAll('.cp-hl-slide-text');
        const prevBtn = document.getElementById('vpcHlPrev');
        const nextBtn = document.getElementById('vpcHlNext');
        let currentIdx = 0;
        const total = imgSlides.length;

        function showSlide(idx) {
          if (total <= 0) return;
          currentIdx = (idx + total) % total;
          imgSlides.forEach((el, i) => {
            el.classList.toggle('is-active', i === currentIdx);
            el.setAttribute('aria-hidden', i === currentIdx ? 'false' : 'true');
          });
          txtSlides.forEach((el, i) => {
            el.classList.toggle('is-active', i === currentIdx);
          });
        }

        if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIdx - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIdx + 1));

        let autoTimer = total > 1 ? setInterval(() => showSlide(currentIdx + 1), 6000) : null;
        hlCarousel.addEventListener('mouseenter', () => { if (autoTimer) clearInterval(autoTimer); });
        hlCarousel.addEventListener('mouseleave', () => {
          if (total > 1) {
            if (autoTimer) clearInterval(autoTimer);
            autoTimer = setInterval(() => showSlide(currentIdx + 1), 6000);
          }
        });
      }

      // Hero Title Typewriter (starts after left text & right video slide-in)
      const typeLiveEl = document.getElementById('heroTypeLive');
      const typeCursorEl = document.getElementById('heroTypeCursor');
      if (typeLiveEl) {
        const fullTitle = 'VEL Pharmacy College';
        let charPos = 0;
        typeLiveEl.textContent = '';
        setTimeout(() => {
          const typeInterval = setInterval(() => {
            charPos++;
            typeLiveEl.textContent = fullTitle.slice(0, charPos);
            if (charPos >= fullTitle.length) {
              clearInterval(typeInterval);
              if (typeCursorEl) {
                setTimeout(() => typeCursorEl.classList.add('is-done'), 1000);
              }
            }
          }, 50);
        }, 700);
      }

      // Placements Pathways Horizontal Scroll Arrows
      const vpTrack = document.getElementById('vpCardsTrack');
      const vpPrev = document.getElementById('vpTrackPrev');
      const vpNext = document.getElementById('vpTrackNext');
      if (vpTrack) {
        if (vpPrev) vpPrev.addEventListener('click', () => vpTrack.scrollBy({ left: -300, behavior: 'smooth' }));
        if (vpNext) vpNext.addEventListener('click', () => vpTrack.scrollBy({ left: 300, behavior: 'smooth' }));
      }

      // More Questions FAQ Toggle
      const btnToggle = document.getElementById('btnToggleFaqMore');
      if (btnToggle) {
        btnToggle.addEventListener('click', function () {
          const hiddenItems = document.querySelectorAll('.faq-item-more');
          const isExpanded = btnToggle.getAttribute('aria-expanded') === 'true';
          hiddenItems.forEach(function (item) {
            if (isExpanded) {
              item.classList.remove('is-visible', 'active');
              const ans = item.querySelector('.faq-answer');
              if (ans) ans.style.maxHeight = null;
            } else {
              item.classList.add('is-visible');
            }
          });
          btnToggle.setAttribute('aria-expanded', String(!isExpanded));
          const btnText = document.getElementById('faqMoreBtnText');
          const btnIcon = document.getElementById('faqMoreBtnIcon');
          if (btnText) btnText.textContent = isExpanded ? 'More Questions (Why VEL is Better)' : 'Show Fewer Questions';
          if (btnIcon) btnIcon.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
        });
      }
    });
  <\/script>` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
