import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { t as createAstro } from "./compiler_CF8_Bymz.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import { a as getEvents, f as slugifyEvent, i as getContactSettings, n as assetUrl, r as getAllPagesContent, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
import { C as renderComponent, I as addAttribute, M as maybeRenderHead, P as createRenderInstruction, j as renderTemplate } from "./sequence_CCtm1Oa1.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/pages/events/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://velpharmacycollege.com");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { slug } = Astro.params;
	const [allCms, contactCfg, strapiEvents] = await Promise.all([
		getAllPagesContent(),
		getContactSettings(),
		getEvents()
	]);
	const homeEvents = Array.isArray(allCms.home?.events_highlights?.events) ? allCms.home.events_highlights.events : [];
	const allEventsRaw = strapiEvents.length > 0 ? strapiEvents : homeEvents;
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
	const normalizedEvents = allEventsRaw.map((ev) => {
		let month = ev.month || "";
		let day = ev.day || "";
		let year = ev.year || "";
		if (ev.date) {
			const d = new Date(ev.date);
			if (!Number.isNaN(d.getTime())) {
				if (!month) month = months[d.getUTCMonth()];
				if (!day) day = String(d.getUTCDate()).padStart(2, "0");
				if (!year) year = String(d.getUTCFullYear());
			}
		}
		const evSlug = slugifyEvent(ev);
		return {
			...ev,
			month,
			day,
			year,
			evSlug
		};
	});
	const event = normalizedEvents.find((ev) => ev.evSlug === slug) || normalizedEvents.find((ev) => String(ev.documentId || ev.id || "") === slug) || normalizedEvents[0];
	if (!event) return Astro.redirect("/");
	function getEventMediaSet(ev) {
		if (ev.flyer_url) {
			const g = Array.isArray(ev.gallery_urls) && ev.gallery_urls.length > 0 ? ev.gallery_urls.map((u) => assetUrl(u)) : [
				assetUrl("assets/images/campus-front.jpg"),
				assetUrl("assets/images/seminar-hall.jpg"),
				assetUrl("assets/images/research-lab-modern.jpg")
			];
			return {
				flyer: assetUrl(ev.flyer_url),
				gallery: g
			};
		}
		const text = `${ev.title || ""} ${ev.category || ""} ${ev.description || ""}`.toLowerCase();
		if (text.includes("hospital") || text.includes("ward") || text.includes("clinical") || text.includes("vmch")) return {
			flyer: assetUrl("assets/images/hospital-facility.jpg"),
			gallery: [
				assetUrl("assets/images/hospital-facility.jpg"),
				assetUrl("assets/images/pharmacy-lab-main.jpg"),
				assetUrl("assets/images/Group_pic.jpg")
			]
		};
		if (text.includes("pharmacovigilance") || text.includes("symposium") || text.includes("adverse") || text.includes("conference")) return {
			flyer: assetUrl("assets/images/seminar-hall.jpg"),
			gallery: [
				assetUrl("assets/images/seminar-hall.jpg"),
				assetUrl("assets/images/analysis-lab.jpg"),
				assetUrl("assets/images/lecture-hall.jpg")
			]
		};
		if (text.includes("rural") || text.includes("camp") || text.includes("week") || text.includes("health")) return {
			flyer: assetUrl("assets/images/Group_pic.jpg"),
			gallery: [
				assetUrl("assets/images/Group_pic.jpg"),
				assetUrl("assets/images/campus-main-entrance.jpg"),
				assetUrl("assets/images/hospital-facility.jpg")
			]
		};
		return {
			flyer: assetUrl("assets/images/research-lab-modern.jpg"),
			gallery: [
				assetUrl("assets/images/research-lab-modern.jpg"),
				assetUrl("assets/images/instrumentation-lab.jpg"),
				assetUrl("assets/images/campus-front.jpg")
			]
		};
	}
	const mediaSet = getEventMediaSet(event);
	const otherEvents = normalizedEvents.filter((ev) => ev.evSlug !== event.evSlug).slice(0, 4);
	const phonePrimary = contactCfg.phone_primary || "+91 812 261 3300";
	const emailPrimary = contactCfg.email_primary || "principalvpc@vistas.ac.in";
	const eventCategory = event.category || "Upcoming Academic Event";
	const eventVenue = event.venue || "Vel Medical College & Hospital Campus (VMCH), Tiruvallur";
	const eventTime = event.time || "09:30 AM – 04:00 PM";
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${event.title} | Upcoming Events | VEL Pharmacy College`,
		"description": event.description || `${event.title} at VEL Pharmacy College, VISTAS.`,
		"currentPage": "events",
		"data-astro-cid-7s2tzxsd": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="ev-detail-hero" data-astro-cid-7s2tzxsd><div class="container" data-astro-cid-7s2tzxsd><nav class="ev-breadcrumb" aria-label="Breadcrumb" data-astro-cid-7s2tzxsd><a href="/" data-astro-cid-7s2tzxsd>Home</a><span aria-hidden="true" data-astro-cid-7s2tzxsd>/</span><a href="/events" data-astro-cid-7s2tzxsd>Upcoming Events</a><span aria-hidden="true" data-astro-cid-7s2tzxsd>/</span><span data-astro-cid-7s2tzxsd>${event.title}</span></nav><div class="ev-hero-layout" data-astro-cid-7s2tzxsd><div class="ev-hero-copy" data-astro-cid-7s2tzxsd><span class="ev-cat-pill" data-astro-cid-7s2tzxsd>${eventCategory}</span><h1 class="ev-hero-title" data-astro-cid-7s2tzxsd>${event.title}</h1><p class="ev-hero-sub" data-astro-cid-7s2tzxsd>${event.description || "Join faculty, clinical preceptors, and B.Pharm scholars for this academic and clinical enrichment session at VEL Pharmacy College."}</p><div class="ev-meta-chips" data-astro-cid-7s2tzxsd><div class="ev-meta-chip" data-astro-cid-7s2tzxsd><span class="ev-meta-lbl" data-astro-cid-7s2tzxsd>Date</span><strong data-astro-cid-7s2tzxsd>${event.day} ${event.month} ${event.year}</strong></div><div class="ev-meta-chip" data-astro-cid-7s2tzxsd><span class="ev-meta-lbl" data-astro-cid-7s2tzxsd>Schedule</span><strong data-astro-cid-7s2tzxsd>${eventTime}</strong></div><div class="ev-meta-chip" data-astro-cid-7s2tzxsd><span class="ev-meta-lbl" data-astro-cid-7s2tzxsd>Venue</span><strong data-astro-cid-7s2tzxsd>${eventVenue}</strong></div></div><div class="ev-hero-actions" data-astro-cid-7s2tzxsd><a href="/enquiry" class="ev-btn-gold" data-astro-cid-7s2tzxsd>Register / Enquire Now &rarr;</a><a href="/#events-highlights" class="ev-btn-outline" data-astro-cid-7s2tzxsd>&larr; Back to Home</a></div></div></div></div></section><section class="ev-showcase-section" data-astro-cid-7s2tzxsd><div class="container" data-astro-cid-7s2tzxsd><div class="ev-showcase-grid" data-astro-cid-7s2tzxsd><!-- Designed Official Event Flyer Poster --><div class="ev-flyer-col" data-astro-cid-7s2tzxsd><div class="ev-flyer-poster" id="evFlyerPoster" role="button" tabindex="0" aria-label="Open full-size event flyer" data-astro-cid-7s2tzxsd><div class="ev-flyer-top-band" data-astro-cid-7s2tzxsd><span class="ev-flyer-org" data-astro-cid-7s2tzxsd>VEL PHARMACY COLLEGE &bull; VISTAS</span><span class="ev-flyer-tag" data-astro-cid-7s2tzxsd>${eventCategory}</span></div><div class="ev-flyer-visual" data-astro-cid-7s2tzxsd><img${addAttribute(mediaSet.flyer, "src")}${addAttribute(`${event.title} official event flyer`, "alt")} loading="eager" data-astro-cid-7s2tzxsd><div class="ev-flyer-date-stamp" data-astro-cid-7s2tzxsd><span class="efd-day" data-astro-cid-7s2tzxsd>${event.day}</span><span class="efd-mon" data-astro-cid-7s2tzxsd>${event.month}</span><span class="efd-yr" data-astro-cid-7s2tzxsd>${event.year}</span></div><span class="ev-flyer-zoom-hint" data-astro-cid-7s2tzxsd>Click to View Flyer</span></div><div class="ev-flyer-footer-band" data-astro-cid-7s2tzxsd><h2 class="ev-flyer-poster-title" data-astro-cid-7s2tzxsd>${event.title}</h2><p class="ev-flyer-poster-meta" data-astro-cid-7s2tzxsd>${eventTime} &bull; ${eventVenue}</p><div class="ev-flyer-contact-strip" data-astro-cid-7s2tzxsd><span data-astro-cid-7s2tzxsd>Admissions &amp; Events Desk: ${phonePrimary}</span><span data-astro-cid-7s2tzxsd>${emailPrimary}</span></div></div></div></div><!-- Event Content & Programme Details --><div class="ev-content-col" data-astro-cid-7s2tzxsd><div class="ev-content-card" data-astro-cid-7s2tzxsd><span class="ev-section-kicker" data-astro-cid-7s2tzxsd>EVENT OVERVIEW &amp; PROGRAMME BRIEF</span><h2 class="ev-content-heading" data-astro-cid-7s2tzxsd>About This Event</h2><p class="ev-content-lead" data-astro-cid-7s2tzxsd>${event.full_content || event.description || "Designed to bridge classroom pharmaceutical science with real-world clinical and industrial practice at VEL Pharmacy College."}</p><div class="ev-highlights-box" data-astro-cid-7s2tzxsd><h3 data-astro-cid-7s2tzxsd>Key Programme Highlights</h3><ul data-astro-cid-7s2tzxsd><li data-astro-cid-7s2tzxsd>Hands-on exposure guided by senior clinical preceptors and VPC pharmacy faculty.</li><li data-astro-cid-7s2tzxsd>Aligned with PCI New Delhi &amp; NEP 2020 B.Pharm curriculum competencies.</li><li data-astro-cid-7s2tzxsd>Interactive Q&amp;A, case-based learning modules, and certificate of participation.</li><li data-astro-cid-7s2tzxsd>Hosted at ${eventVenue}.</li></ul></div><div class="ev-gallery-block" data-astro-cid-7s2tzxsd><h3 data-astro-cid-7s2tzxsd>Related Event &amp; Campus Visuals</h3><div class="ev-gallery-grid" data-astro-cid-7s2tzxsd>${mediaSet.gallery.map((imgUrl, idx) => renderTemplate`<button type="button" class="ev-gallery-thumb"${addAttribute(imgUrl, "data-lightbox-src")}${addAttribute(`View event image ${idx + 1}`, "aria-label")} data-astro-cid-7s2tzxsd><img${addAttribute(imgUrl, "src")}${addAttribute(`${event.title} visual ${idx + 1}`, "alt")} loading="lazy" data-astro-cid-7s2tzxsd></button>`)}</div></div></div></div></div>${otherEvents.length > 0 && renderTemplate`<div class="ev-more-section" data-astro-cid-7s2tzxsd><div class="ev-more-head" data-astro-cid-7s2tzxsd><h2 data-astro-cid-7s2tzxsd>More Upcoming Events</h2><a href="/events" data-astro-cid-7s2tzxsd>View All Events &rarr;</a></div><div class="ev-more-grid" data-astro-cid-7s2tzxsd>${otherEvents.map((item) => renderTemplate`<a${addAttribute(`/events/${item.evSlug}`, "href")} class="ev-more-card" data-astro-cid-7s2tzxsd><div class="ev-more-date" data-astro-cid-7s2tzxsd><strong data-astro-cid-7s2tzxsd>${item.day}</strong><span data-astro-cid-7s2tzxsd>${item.month} ${item.year}</span></div><div class="ev-more-body" data-astro-cid-7s2tzxsd><h3 data-astro-cid-7s2tzxsd>${item.title}</h3><p data-astro-cid-7s2tzxsd>${item.description || item.venue || "VEL Pharmacy College"}</p></div></a>`)}</div></div>`}</div></section><div class="ev-lightbox" id="evLightbox" hidden aria-modal="true" role="dialog" aria-label="Event image preview" data-astro-cid-7s2tzxsd><button type="button" class="ev-lightbox-close" id="evLightboxClose" aria-label="Close preview" data-astro-cid-7s2tzxsd>&times;</button><img src="" alt="Event flyer preview" id="evLightboxImg" data-astro-cid-7s2tzxsd></div>` })}${renderScript($$result, "/src/pages/events/[slug].astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/pages/events/[slug].astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/events/[slug].astro";
var $$url = "/events/[slug]";
// \0virtual:astro:page:src/pages/events/[slug]@_@astro
var page = () => _slug__exports;
export { page };
