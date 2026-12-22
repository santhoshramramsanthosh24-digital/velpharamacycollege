import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, M as maybeRenderHead, j as renderTemplate } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import "./compiler_CF8_Bymz.mjs";
import { l as getPageContent, n as assetUrl, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/leadership.astro
var leadership_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Leadership,
	file: () => $$file,
	url: () => $$url
});
var $$Leadership = createComponent(async ($$result, $$props, $$slots) => {
	const leadCms = await getPageContent("leadership");
	const banner = leadCms.banner || {};
	const header = leadCms.section_header || {};
	const leaders = Array.isArray(leadCms.leaders) ? leadCms.leaders : [];
	const gov = leadCms.governance_philosophy || {};
	const cta = leadCms.cta_banner || {};
	const customSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Home",
			item: "https://velpharmacycollege.com/"
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Leadership",
			item: "https://velpharmacycollege.com/leadership"
		}]
	};
	function getInitials(name) {
		return (name || "").trim().replace(/^(Prof\.|Dr\.|Mr\.|Mrs\.|Ms\.)\s+/i, "").trim().split(/\s+/).filter(Boolean).map((p) => p[0].toUpperCase()).join("").slice(0, 2) || "VP";
	}
	function linkHref(url, fallback = "/") {
		if (!url) return fallback;
		return url.startsWith("/") || url.startsWith("http") ? url : `/${url}`;
	}
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"currentPage": "leadership",
		"pageTitle": "Leadership & Governance | VEL Pharmacy College | VISTAS",
		"pageDescription": "Meet the esteemed leadership team of VEL Pharmacy College and VISTAS Deemed University, headed by Founder-Chancellor Dr. Ishari K. Ganesh and visionary academic leaders.",
		"canonicalUrl": "https://velpharmacycollege.com/leadership",
		"customSchema": customSchema
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-banner" aria-label="Page Title Banner"><div class="container-wide"><div class="page-banner-box"><div class="page-banner-content"><nav class="breadcrumb" aria-label="Breadcrumbs"><a href="/">Home</a><span class="breadcrumb-separator">/</span><span class="breadcrumb-current" aria-current="page">Leadership</span></nav><h1 class="page-title">${banner.title || "Leadership & Governance"}</h1><p class="page-subtitle">${banner.subtitle || "Guided by visionary educational pioneers and dedicated administrators who steer VEL Pharmacy College toward global academic distinction and ethical healthcare leadership."}</p></div><div class="page-banner-media"><div class="page-banner-img-frame"><img${addAttribute(assetUrl(banner.image || "assets/images/Group_pic.jpg"), "src")}${addAttribute(banner.title || "Leadership", "alt")} class="page-banner-img" loading="eager" width="480" height="250"></div></div></div></div></section><section class="section" aria-labelledby="leadershipHeading"><div class="container"><div class="text-center" style="max-width: 780px; margin: 0 auto 3.5rem;"><span class="section-subtitle">${header.subtitle || "Governance & Academic Stewardship"}</span><h2 class="section-title" id="leadershipHeading">${header.title || "Our Leadership Team"}</h2><p class="section-description">${header.description || "Meet the distinguished visionary leaders, university statutory officers, and collegiate administrators steering VISTAS and VEL Pharmacy College."}</p></div>${leaders.map((ldr, lIdx) => renderTemplate`<div class="principal-spotlight-card fade-up"><div class="principal-media">${ldr.image ? renderTemplate`<img${addAttribute(assetUrl(ldr.image), "src")}${addAttribute(ldr.name || "", "alt")} loading="lazy" width="450" height="520">` : renderTemplate`<div style="width: 100%; height: 100%; min-height: 280px; background: linear-gradient(135deg, #1E6A4D 0%, #0D2E21 100%); display: flex; flex-direction: column; align-items: center; justify-content: center; color: #D6B56D; padding: 2rem; text-align: center;"><div style="width: 110px; height: 110px; border-radius: 50%; border: 3px solid #D6B56D; display: flex; align-items: center; justify-content: center; font-family: var(--font-heading); font-size: 2.5rem; font-weight: 800; background: rgba(255,255,255,0.08); margin-bottom: 1rem;">${getInitials(ldr.name || "")}</div><div style="font-size: 0.95rem; font-weight: 700; color: #F5F7F4;">${ldr.name || ""}</div><div style="font-size: 0.78rem; color: #D6B56D; margin-top: 0.25rem;">VISTAS Executive Leadership</div></div>`}</div><div class="principal-body">${ldr.tag && renderTemplate`<div style="margin-bottom: 0.75rem;"><span${addAttribute(`badge-tag ${lIdx % 2 === 0 ? "badge-tag-primary" : ""}`, "class")} style="font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${ldr.tag}</span></div>`}<div class="principal-quote">❝ ${ldr.quote || ""} ❞</div><div class="principal-info"><h3>${ldr.name || ""}</h3><span>${ldr.title || ""}</span>${Array.isArray(ldr.badges) && ldr.badges.length > 0 && renderTemplate`<div style="margin-top: 0.75rem; display: flex; flex-wrap: wrap; gap: 0.5rem;">${ldr.badges.map((badgeTxt, bIdx) => renderTemplate`<span${addAttribute(`badge-tag ${bIdx === 0 ? "badge-tag-primary" : ""}`, "class")}>${badgeTxt}</span>`)}</div>`}</div></div></div>`)}</div></section><section class="section section-alt" aria-labelledby="principlesHeading"><div class="container"><div class="text-center" style="max-width: 720px; margin: 0 auto 3.5rem;"><span class="section-subtitle">${gov.subtitle || "Ethical Foundation"}</span><h2 class="section-title" id="principlesHeading">${gov.title || "Our Governance Philosophy"}</h2><p class="section-description">${gov.description || "VEL Pharmacy College operates under strict regulatory compliance with the Pharmacy Council of India (PCI) and UGC guidelines."}</p></div><div class="governance-cards-grid">${(gov.cards || []).map((gCard, gIdx) => renderTemplate`<div${addAttribute(`feature-card fade-up ${gIdx === 1 ? "delay-1" : gIdx === 2 ? "delay-2" : ""}`, "class")}><div class="feature-icon" style="background: var(--color-primary-subtle); color: var(--color-primary);"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div><h3 class="feature-title">${gCard.title || ""}</h3><p class="feature-text">${gCard.desc || ""}</p></div>`)}</div></div></section><section class="section" style="background: #FFFFFF; padding-top: 1.5rem; padding-bottom: 5.5rem;" aria-label="Admissions Call to Action"><div class="container"><div class="cta-banner fade-up"><h2>${cta.title || "Begin Your Journey in Pharmaceutical Excellence"}</h2><p style="margin: 0 auto 2rem;">${cta.subtitle || "Enroll in the 4-year B.Pharm degree program at VEL Pharmacy College and learn under the guidance of visionary academic mentors."}</p><div class="cta-buttons"><a${addAttribute(linkHref(cta.btn1_link, "/enquiry"), "href")} class="btn btn-primary" style="background: #D6B56D; color: #1E6A4D; font-weight: 700;"><span>${cta.btn1_text || "Apply for Admissions"}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a><a${addAttribute(linkHref(cta.btn2_link, "/contact-us"), "href")} class="btn btn-outline-white"><span>${cta.btn2_text || "Contact Admissions Office"}</span></a></div></div></div></section>` })}`;
}, "/src/pages/leadership.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/leadership.astro";
var $$url = "/leadership";
// \0virtual:astro:page:src/pages/leadership@_@astro
var page = () => leadership_exports;
export { page };
