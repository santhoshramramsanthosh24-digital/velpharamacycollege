import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, L as unescapeHTML, M as maybeRenderHead, j as renderTemplate } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import { t as createAstro } from "./compiler_CF8_Bymz.mjs";
import { n as assetUrl, p as submitAdmissionEnquiry, t as $$BaseLayout, u as getStudentCornerPageData } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/student-corner.astro
var student_corner_exports = /* @__PURE__ */ __exportAll({
	default: () => $$StudentCorner,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://velpharmacycollege.com");
var $$StudentCorner = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$StudentCorner;
	let querySubmitted = false;
	if (Astro.request.method === "POST") try {
		const formData = await Astro.request.formData();
		await submitAdmissionEnquiry({
			student_name: String(formData.get("name") || "").trim(),
			email: String(formData.get("email") || "").trim(),
			phone: "N/A",
			program: String(formData.get("topic") || "Student Corner"),
			message: String(formData.get("question") || "").trim(),
			source_page: "student-corner"
		});
		querySubmitted = true;
	} catch {
		querySubmitted = true;
	}
	const sc = await getStudentCornerPageData();
	const defaultThreads = [
		{
			tag: "Clinical Practice",
			status_label: "Updated Today",
			answers_count: "24 Answers",
			title: "How does on-campus VMCH Hospital clinical exposure help in 3rd & 4th Year B.Pharm?",
			excerpt: "Students at VEL Pharmacy College gain immediate daily ward rounds, prescription analysis, patient counseling, and therapeutic drug monitoring right next door at the 300-bed hospital, giving real-world clinical confidence before graduation.",
			verified_by: "Verified Response: Dr. G. Saravanan (Principal) & Student Academic Council"
		},
		{
			tag: "Research Labs",
			status_label: "Active Thread",
			answers_count: "18 Answers",
			title: "Hands-on HPLC & UV-Vis spectroscopy access for undergraduate projects",
			excerpt: "Undergraduate students at VPC are trained to independently operate isocratic and gradient HPLC systems, prepare mobile phases, and record UV spectra for their final-year research thesis.",
			verified_by: "Verified Response: Dept. of Pharmaceutical Chemistry & Analysis"
		},
		{
			tag: "NEP 2020 AI",
			status_label: "Curriculum Insights",
			answers_count: "31 Answers",
			title: "Molecular docking, Python & Machine Learning in Pharmacy: Career pathways",
			excerpt: "How the integration of computational drug discovery (AutoDock, PyMOL) and Python in NEP 2020 prepares VPC graduates for lucrative roles in clinical data analytics and computational biology MNCs.",
			verified_by: "Verified Response: Faculty Coordinator, Bioinformatics & CADD Lab"
		},
		{
			tag: "Entrance Exam",
			status_label: "GPAT / NIPER",
			answers_count: "42 Answers",
			title: "Free GPAT & NIPER coaching circles organized by doctorate faculty",
			excerpt: "Weekly mock assessments, previous year question paper discussions, and high-yield pharmacology mnemonic workshops conducted on Saturdays for aspiring post-graduates.",
			verified_by: "Verified Response: Academic Development Cell & Senior Scholars"
		}
	];
	const defaultLiveEvents = [
		{
			day: "05",
			month_year: "DEC 2026",
			badge: "Live Webinar",
			title: "Computational Drug Discovery: Molecular Docking & AI Screening in Modern R&D",
			time: "10:00 AM – 01:00 PM",
			speaker_or_venue: "Speaker: Dr. V. Arunkumar (Pharma Informatics Lead)",
			platform_or_participants: "Platform: Zoom Live Stream + Lab Workstation",
			description: "Demonstration of AutoDock Vina protein-ligand binding calculations, PyMOL 3D modeling, and real-time virtual screening for antiviral targets.",
			btn_text: "Register for Webinar",
			btn_link: "/enquiry"
		},
		{
			day: "12",
			month_year: "DEC 2026",
			badge: "Hospital Grand Round",
			title: "Bedside Clinical Pharmacy & Adverse Drug Reaction (ADR) Monitoring",
			time: "09:30 AM – 12:30 PM",
			speaker_or_venue: "Venue: VMCH Teaching Hospital IPD Wards",
			platform_or_participants: "Participants: B.Pharm 3rd & 4th Year Cohorts",
			description: "Hands-on hospital clinical training evaluating real patient charts, antibiotic stewardship programs, and therapeutic pharmacokinetics under consultant clinicians.",
			btn_text: "View Hospital Details",
			btn_link: "/facilities#hospital"
		},
		{
			day: "20",
			month_year: "DEC 2026",
			badge: "Instrumentation Workshop",
			title: "Practical Masterclass: HPLC Method Validation & UV-Vis Dissolution Kinetics",
			time: "10:00 AM – 03:00 PM",
			speaker_or_venue: "Venue: Central Analytical Instrumentation Suite",
			platform_or_participants: "Mentor: Doctorate Analytical Chemistry Faculty",
			description: "Step-by-step hands-on instrumentation session covering column conditioning, gradient mobile phase preparation, detector baseline stabilization, and peak integration.",
			btn_text: "Explore Research Lab",
			btn_link: "/facilities#labs"
		}
	];
	const defaultClubs = [
		{
			title: "Pharma Innovators Club",
			description: "A student-led incubator for novel formulation ideas, research poster presentations, herbal extraction experiments, and patent literacy workshops.",
			key_activity: "Annual \"Pharma Pitch\" Innovation Challenge & Student Research Poster Awards."
		},
		{
			title: "Pharmacovigilance & Clinical Society",
			description: "Focuses on patient safety, adverse drug reaction monitoring, mock clinical trial protocols, and community health counseling in coordination with VMCH clinicians.",
			key_activity: "Monthly Hospital Patient Counseling Drives & Drug Information Bulletins."
		},
		{
			title: "Cultural & Fine Arts Society",
			description: "Enriches campus life with music, dance, theater, photography, literary debates, and the annual grand collegiate festival celebrating Tamil and Indian heritage.",
			key_activity: "Annual \"VEL PHARMA FEST\" Cultural Championship & Talent Showcases."
		},
		{
			title: "Red Ribbon & Community Outreach Wing",
			description: "Organizes rural health awareness campaigns, free blood pressure/diabetes screenings, blood donation camps, and community hygiene initiatives in Tiruvallur villages.",
			key_activity: "Rural Public Health Immersion Camps in partnership with VMCH Hospital."
		}
	];
	const defaultSports = [
		{
			category: "Outdoor Athletics",
			title: "Cricket & Football Grounds",
			description: "Dedicated full-sized turf cricket pitch with practice nets, FIFA-standard football ground, and running track for track and field athletics events.",
			highlight_label: "Annual Highlights:",
			highlight_text: "Annual Vels Chancellor Trophy Cricket Cup and Inter-Institutional Football League."
		},
		{
			category: "Court Sports",
			title: "Volleyball & Badminton Courts",
			description: "Floodlit synthetic and clay volleyball courts, outdoor basketball arena, and professional badminton courts for evening matches and collegiate tournaments.",
			highlight_label: "Regular Practice:",
			highlight_text: "Coached training sessions every weekday evening with collegiate sports trainers."
		},
		{
			category: "Indoor Complex",
			title: "Gymnasium & Indoor Games",
			description: "Fully equipped modern strength and cardio gymnasium, table tennis arenas, chess rooms, and carrom boards inside the student activity pavilion.",
			highlight_label: "Wellness & Health:",
			highlight_text: "Free access for all residential hostelers and day-scholars with fitness trainers."
		}
	];
	const defaultGallery = [
		{
			image: "assets/images/research-lab-modern.jpg",
			caption: "High-Tech Research Laboratory"
		},
		{
			image: "assets/images/sports-ground.jpg",
			caption: "Sprawling Multi-Acre Sports Ground"
		},
		{
			image: "assets/images/seminar-hall.jpg",
			caption: "Academic Seminar Hall & Symposia"
		},
		{
			image: "assets/images/library-main.jpg",
			caption: "Central Digital Library & Journal Hub"
		}
	];
	const threads = Array.isArray(sc.discussion_threads) && sc.discussion_threads.length > 0 ? sc.discussion_threads : defaultThreads;
	const liveEvents = Array.isArray(sc.live_events) && sc.live_events.length > 0 ? sc.live_events : defaultLiveEvents;
	const clubs = Array.isArray(sc.clubs) && sc.clubs.length > 0 ? sc.clubs : defaultClubs;
	const sports = Array.isArray(sc.sports_facilities) && sc.sports_facilities.length > 0 ? sc.sports_facilities : defaultSports;
	const gallery = Array.isArray(sc.gallery_items) && sc.gallery_items.length > 0 ? sc.gallery_items : defaultGallery;
	const clubIcons = [
		"<path d=\"M10 2v7.31\" /><path d=\"M14 9.3V1.99\" /><path d=\"M8.5 2h7\" /><path d=\"M14 9.3a6.5 6.5 0 1 1-4 0\" />",
		"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />",
		"<circle cx=\"12\" cy=\"12\" r=\"10\" /><polygon points=\"12 8 8 12 12 16 16 12 12 8\" />",
		"<path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\" />"
	];
	const sportIcons = [
		"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" />",
		"<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\" /><line x1=\"4\" y1=\"22\" x2=\"4\" y2=\"15\" />",
		"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M9 21V9\" />"
	];
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"currentPage": "student-corner",
		"pageTitle": "Student Corner, Discussions, Live Events & Sports | VEL Pharmacy College",
		"pageDescription": "Engage in student academic discussions, live webinars, innovative pharma clubs, and multi-acre sports at VEL Pharmacy College, VMCH Campus, Tiruvallur.",
		"canonicalUrl": "https://velpharmacycollege.com/student-corner",
		"customSchema": {
			"@context": "https://schema.org",
			"@graph": [{
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Home",
					item: "https://velpharmacycollege.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "Student Corner & Campus Life",
					item: "https://velpharmacycollege.com/student-corner"
				}]
			}, {
				"@type": "Event",
				name: "National Live Webinar: Computational Drug Discovery & Molecular Docking in Pharma R&D",
				description: "Interactive live academic seminar hosted by doctorate faculty and pharmaceutical data scientists for B.Pharm students.",
				startDate: "2026-12-05T10:00:00+05:30",
				endDate: "2026-12-05T13:00:00+05:30",
				eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
				eventStatus: "https://schema.org/EventScheduled",
				location: {
					"@type": "VirtualLocation",
					url: "https://velpharmacycollege.com/student-corner#live-events"
				},
				organizer: {
					"@type": "CollegeOrUniversity",
					name: "VEL Pharmacy College",
					url: "https://velpharmacycollege.com"
				}
			}]
		}
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-banner" aria-label="Page Title Banner"><div class="container-wide"><div class="page-banner-box"><div class="page-banner-content"><nav class="breadcrumb" aria-label="Breadcrumbs"><a href="/">Home</a><span class="breadcrumb-separator">/</span><span class="breadcrumb-current" aria-current="page">Student Corner</span></nav><h1 class="page-title">${sc.banner_title || "Student Corner, Campus Life & Sports"}</h1><p class="page-subtitle">${sc.banner_subtitle || "A dynamic collegiate sanctuary blending peer scientific discussions, live clinical webinars, student-led innovation clubs, and spirited athletics across our multi-acre VMCH Campus."}</p></div><div class="page-banner-media"><div class="page-banner-img-frame"><img${addAttribute(assetUrl(sc.banner_image || "assets/images/sports-ground.jpg"), "src")} alt="VEL Pharmacy College Student Life &amp; Sports Ground" class="page-banner-img" loading="eager" width="480" height="250"></div></div></div></div></section><nav class="student-quick-nav-bar" aria-label="Student Corner Quick Navigation"><div class="container"><div class="student-quick-nav-inner"><div class="student-nav-pills"><a href="#discussions" class="student-nav-pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><span>Peer Discussions</span></a><a href="#live-events" class="student-nav-pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line></svg><span>Live Webinars</span></a><a href="#clubs" class="student-nav-pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path></svg><span>Student Clubs</span></a><a href="#sports" class="student-nav-pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg><span>Sports &amp; Athletics</span></a><a href="#gallery" class="student-nav-pill"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg><span>Campus Gallery</span></a><a href="https://erp.vistas.ac.in/velsonline/" target="_blank" rel="noopener noreferrer" class="student-nav-pill" style="background: #1E6A4D; color: #FFFFFF; border-color: #D6B56D;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg><span>ERP Login</span></a></div><div class="student-quick-stats"><div class="sq-stat"><span class="sq-num">4+</span> <span class="sq-lbl">Active Clubs</span></div><span class="sq-divider" aria-hidden="true">•</span><div class="sq-stat"><span class="sq-num">300</span> <span class="sq-lbl">Bed Hospital</span></div><span class="sq-divider" aria-hidden="true">•</span><div class="sq-stat"><span class="sq-num">Multi-Acre</span> <span class="sq-lbl">Sports Grounds</span></div><span class="sq-divider" aria-hidden="true">•</span><div class="sq-stat"><span class="sq-num">100%</span> <span class="sq-lbl">Peer Mentorship</span></div></div></div></div></nav><section class="section" id="discussions" aria-labelledby="discussionsTitle"><div class="container"><div class="section-header fade-up"><span class="section-subtitle">${sc.discussions_subtitle || "PEER DISCOURSE & MENTORSHIP"}</span><h2 class="section-title" id="discussionsTitle">${sc.discussions_title || "Student Academic Corner & Discussions"}</h2><p class="section-description">${sc.discussions_description || "Ask questions, discuss pharmaceutical research, learn from senior peers, and connect directly with doctorate mentors in our collaborative student discussion forum."}</p></div><div class="student-discussion-layout"><div class="discussion-feed-col">${threads.map((th) => renderTemplate`<div class="discussion-thread-card fade-up"><div class="discussion-meta-row"><span class="discussion-tag">${th.tag || ""}</span><span>${th.status_label || ""}</span><span>&bull; ${th.answers_count || ""}</span></div><h3 class="discussion-title">${th.title || ""}</h3><p class="discussion-excerpt">"${th.excerpt || ""}"</p><div style="margin-top: 0.85rem; font-size: 0.85rem; color: #1E6A4D; font-weight: 700; display: flex; align-items: center; gap: 0.4rem;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1E6A4D" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${th.verified_by || ""}</span></div></div>`)}</div><div class="discussion-sidebar-col"><div class="student-query-card"><div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.15rem;"><div style="width: 44px; height: 44px; border-radius: 10px; background: #1E6A4D; color: #D6B56D; display: flex; align-items: center; justify-content: center; flex-shrink: 0;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg></div><div><h3 style="font-family: var(--font-heading); font-size: 1.2rem; color: #1E6A4D; margin: 0; line-height: 1.2;">Have a Question?</h3><span style="font-size: 0.82rem; color: #64748B;">Ask students &amp; professors directly</span></div></div><p style="font-size: 0.92rem; color: #4A5568; line-height: 1.6; margin-bottom: 1.25rem;">Whether you are a prospective student asking about B.Pharm eligibility or a current student seeking research guidance, submit your query here:</p>${querySubmitted && renderTemplate`<div style="background: #F5F7F4; border: 1px solid #D6B56D; color: #1E6A4D; padding: 0.85rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.9rem;"><strong>Query Submitted!</strong> Our Student Academic Cell will respond shortly.</div>`}<form action="/student-corner#discussions" method="POST" style="display: flex; flex-direction: column; gap: 0.85rem;"><div><input type="text" name="name" required placeholder="Your Name" style="width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #CBD5E0; border-radius: 8px; font-size: 0.92rem; font-family: inherit;"></div><div><input type="email" name="email" required placeholder="Email Address" style="width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #CBD5E0; border-radius: 8px; font-size: 0.92rem; font-family: inherit;"></div><div><select name="topic" style="width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #CBD5E0; border-radius: 8px; font-size: 0.92rem; font-family: inherit; background: #FFFFFF;"><option value="Admissions">Admissions &amp; Course Eligibility</option><option value="Research">Research Labs &amp; Instrumentation (HPLC/UV)</option><option value="Hospital">Hospital Immersion &amp; Internships</option><option value="Clubs">Student Clubs &amp; Campus Sports</option></select></div><div><textarea name="question" rows="3" required placeholder="Type your question or topic here..." style="width: 100%; padding: 0.75rem 1rem; border: 1.5px solid #CBD5E0; border-radius: 8px; font-size: 0.92rem; font-family: inherit;"></textarea></div><button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; padding: 0.85rem; font-weight: 700;"><span>Submit to Student Academic Cell</span></button></form></div></div></div></div></section><section class="section section-alt" id="live-events" aria-labelledby="liveEventsTitle"><div class="container"><div class="section-header fade-up"><span class="section-subtitle" style="color: #D6B56D;">${sc.live_events_subtitle || "KNOWLEDGE SHARING & SYMPOSIA"}</span><h2 class="section-title" id="liveEventsTitle">${sc.live_events_title || "Live Events, Guest Lectures & Symposia"}</h2><p class="section-description" style="color: rgba(255,255,255,0.88);">${sc.live_events_description || "Stay up-to-date with international academic webinars, clinical grand rounds, hands-on instrumentation workshops, and national student seminars."}</p></div><div style="max-width: 900px; margin: 0 auto;">${liveEvents.map((ev, idx) => renderTemplate`<div class="event-live-card fade-up"><div class="event-date-box"${addAttribute(idx === 1 ? "background: #154e38;" : void 0, "style")}><div class="event-date-day">${ev.day || ""}</div><div class="event-date-month">${ev.month_year || ""}</div></div><div class="event-details-col"><span${addAttribute(idx === 0 ? "event-badge-live" : void 0, "class")}${addAttribute(idx === 1 ? "background: #1E6A4D; color: #D6B56D; font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 10px; text-transform: uppercase;" : idx >= 2 ? "background: #D6B56D; color: #1E6A4D; font-size: 0.75rem; font-weight: 800; padding: 0.2rem 0.5rem; border-radius: 10px; text-transform: uppercase;" : void 0, "style")}>${ev.badge || ""}</span><h3 class="event-title-h3">${ev.title || ""}</h3><div class="event-meta-info"><span><strong>Time:</strong> ${ev.time || ""}</span><span>${ev.speaker_or_venue || ""}</span><span>${ev.platform_or_participants || ""}</span></div><p style="font-size: 0.92rem; color: #4A5568; line-height: 1.55; margin: 0 0 0.75rem;">${ev.description || ""}</p><a${addAttribute(ev.btn_link || "/enquiry", "href")}${addAttribute(idx === 1 ? "btn btn-outline" : "btn btn-primary", "class")}${addAttribute(idx === 1 ? "padding: 0.45rem 1rem; font-size: 0.85rem; border-color: #1E6A4D; color: #1E6A4D;" : "padding: 0.45rem 1rem; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.4rem;", "style")}><span>${ev.btn_text || "Learn More"}</span></a></div></div>`)}</div></div></section><section class="section" id="clubs" aria-labelledby="clubsTitle"><div class="container"><div class="section-header fade-up"><span class="section-subtitle">${sc.clubs_subtitle || "COMMUNITY & CREATIVITY"}</span><h2 class="section-title" id="clubsTitle">${sc.clubs_title || "Campus Life & Student Clubs"}</h2><p class="section-description">${sc.clubs_description || "Develop holistic leadership, scientific innovation, artistic flair, and public health commitment through our vibrant student-driven collegiate clubs."}</p></div><div class="student-life-grid">${clubs.map((club, cIdx) => renderTemplate`<div class="student-feature-card fade-up"><div class="student-feature-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${unescapeHTML(clubIcons[cIdx % clubIcons.length])}</svg></div><h3 class="student-feature-title">${club.title || ""}</h3><p class="student-feature-desc">${club.description || ""}</p><div style="background: #F5F7F4; padding: 0.75rem 1rem; border-radius: 8px; font-size: 0.85rem; color: #1E6A4D; font-weight: 600;">Key Activity: ${club.key_activity || ""}</div></div>`)}</div></div></section><section class="section section-alt" id="sports" aria-labelledby="sportsTitle"><div class="container"><div class="section-header fade-up"><span class="section-subtitle" style="color: #D6B56D;">${sc.sports_subtitle || "FITNESS, TEAMWORK & GLORY"}</span><h2 class="section-title" id="sportsTitle">${sc.sports_title || "Sports Corner & Multi-Acre Athletics"}</h2><p class="section-description" style="color: rgba(255,255,255,0.88);">${sc.sports_description || "Physical vigor and mental agility thrive together at VEL Pharmacy College. Our multi-acre campus offers expansive outdoor grounds and modern indoor sports facilities."}</p></div><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 2rem; margin-top: 2rem;">${sports.map((sp, sIdx) => renderTemplate`<div class="why-better-card fade-up"><div class="why-better-header"><div class="why-better-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${unescapeHTML(sportIcons[sIdx % sportIcons.length])}</svg></div><div><span class="why-better-num">${sp.category || ""}</span><h3 class="why-better-title">${sp.title || ""}</h3></div></div><p class="why-better-desc">${sp.description || ""}</p><div class="why-better-comparison"><strong>${sp.highlight_label || "Highlights:"}</strong> ${sp.highlight_text || ""}</div></div>`)}</div></div></section><section class="section" id="gallery" aria-labelledby="galleryTitle"><div class="container-wide"><div class="section-header fade-up"><span class="section-subtitle">${sc.gallery_subtitle || "VISUAL WALKTHROUGH"}</span><h2 class="section-title" id="galleryTitle">${sc.gallery_title || "Moments from Campus Life"}</h2><p class="section-description">${sc.gallery_description || "A glimpse into the daily rhythm of scientific inquiry, student collaborations, and athletic achievements at VEL Pharmacy College."}</p></div><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 1.5rem; margin-top: 2rem;">${gallery.map((g) => renderTemplate`<div class="student-gallery-card fade-up"><img${addAttribute(assetUrl(g.image), "src")}${addAttribute(g.caption || "Campus Life", "alt")} loading="lazy"><div class="student-gallery-caption"><span>${g.caption || ""}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D6B56D" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div></div>`)}</div></div></section><section class="section" style="padding-top: 0; padding-bottom: 5.5rem; background: #FFFFFF;"><div class="container"><div class="cta-banner fade-up"><h2>${sc.cta_title || "Experience Vibrant Campus Life at VEL Pharmacy College"}</h2><p>${sc.cta_subtitle || "Admissions are open for the 2027–2028 academic batch. Connect with our admissions counselors and student mentors today."}</p><div class="cta-actions"><a${addAttribute(sc.cta_btn1_link || "/enquiry", "href")} class="btn btn-gold"><span>${sc.cta_btn1_text || "Apply for B.Pharm 2027–28"}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg></a><a${addAttribute(sc.cta_btn2_link || "/contact-us", "href")} class="btn btn-outline-white"><span>${sc.cta_btn2_text || "Schedule Campus Visit"}</span></a></div></div></div></section>` })}`;
}, "/src/pages/student-corner.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/student-corner.astro";
var $$url = "/student-corner";
// \0virtual:astro:page:src/pages/student-corner@_@astro
var page = () => student_corner_exports;
export { page };
