import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, M as maybeRenderHead, j as renderTemplate } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import "./compiler_CF8_Bymz.mjs";
import { a as getEvents, f as slugifyEvent, n as assetUrl, r as getAllPagesContent, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/events/index.astro
var events_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const [allCms, strapiEvents] = await Promise.all([getAllPagesContent(), getEvents()]);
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
	const events = allEventsRaw.map((ev) => {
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
		const text = `${ev.title || ""} ${ev.category || ""}`.toLowerCase();
		let thumb = assetUrl("assets/images/research-lab-modern.jpg");
		if (ev.flyer_url) thumb = assetUrl(ev.flyer_url);
		else if (text.includes("hospital") || text.includes("vmch")) thumb = assetUrl("assets/images/hospital-facility.jpg");
		else if (text.includes("pharmacovigilance") || text.includes("symposium")) thumb = assetUrl("assets/images/seminar-hall.jpg");
		else if (text.includes("rural") || text.includes("camp") || text.includes("week")) thumb = assetUrl("assets/images/Group_pic.jpg");
		return {
			...ev,
			month,
			day,
			year,
			thumb,
			evSlug: slugifyEvent(ev)
		};
	});
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "Upcoming Events & Flyers | VEL Pharmacy College",
		"description": "Explore upcoming academic symposia, hospital pharmacy rounds, and clinical workshops at VEL Pharmacy College.",
		"currentPage": "events",
		"data-astro-cid-map3axlu": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="ev-list-hero" data-astro-cid-map3axlu><div class="container" data-astro-cid-map3axlu><span class="ev-list-badge" data-astro-cid-map3axlu>UPCOMING EVENTS &amp; FLYERS</span><h1 data-astro-cid-map3axlu>What's Next at VEL Pharmacy College</h1><p data-astro-cid-map3axlu>Click any upcoming event below to view its official flyer poster, programme details, and related campus visuals.</p></div></section><section class="ev-list-section" data-astro-cid-map3axlu><div class="container" data-astro-cid-map3axlu><div class="ev-list-grid" data-astro-cid-map3axlu>${events.map((ev) => renderTemplate`<a${addAttribute(`/events/${ev.evSlug}`, "href")} class="ev-list-card" data-astro-cid-map3axlu><div class="ev-list-media" data-astro-cid-map3axlu><img${addAttribute(ev.thumb, "src")}${addAttribute(ev.title, "alt")} loading="lazy" data-astro-cid-map3axlu><div class="ev-list-date" data-astro-cid-map3axlu><strong data-astro-cid-map3axlu>${ev.day}</strong><span data-astro-cid-map3axlu>${ev.month} ${ev.year}</span></div></div><div class="ev-list-body" data-astro-cid-map3axlu><span class="ev-list-cat" data-astro-cid-map3axlu>${ev.category || "Academic Event"}</span><h2 data-astro-cid-map3axlu>${ev.title}</h2><p data-astro-cid-map3axlu>${ev.description || ev.venue || "VEL Pharmacy College, VMCH Campus"}</p><span class="ev-list-cta" data-astro-cid-map3axlu>View Event Flyer &amp; Details &rarr;</span></div></a>`)}</div></div></section>` })}`;
}, "/src/pages/events/index.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/events/index.astro";
var $$url = "/events";
// \0virtual:astro:page:src/pages/events/index@_@astro
var page = () => events_exports;
export { page };
