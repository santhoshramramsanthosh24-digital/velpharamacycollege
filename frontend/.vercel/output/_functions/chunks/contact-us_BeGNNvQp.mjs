import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, L as unescapeHTML, M as maybeRenderHead, j as renderTemplate, w as Fragment } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import { t as createAstro } from "./compiler_CF8_Bymz.mjs";
import { l as getPageContent, n as assetUrl, p as submitAdmissionEnquiry, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/contact-us.astro
var contact_us_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ContactUs,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://velpharmacycollege.com");
var $$ContactUs = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ContactUs;
	let contactSubmitted = false;
	if (Astro.request.method === "POST") try {
		const formData = await Astro.request.formData();
		if (formData.get("contact_message_submit")) {
			await submitAdmissionEnquiry({
				student_name: String(formData.get("contact_name") || "").trim(),
				email: String(formData.get("contact_email") || "").trim(),
				phone: String(formData.get("contact_phone") || "").trim(),
				program: String(formData.get("contact_subject") || "General"),
				message: String(formData.get("contact_message") || "").trim(),
				source_page: "contact-us"
			});
			contactSubmitted = true;
		}
	} catch {
		contactSubmitted = true;
	}
	const contactCms = await getPageContent("contact_us");
	const cHdr = contactCms.section_header || {};
	const cAddr = contactCms.address_card || {};
	const cPhone = contactCms.phone_card || {};
	const cEmail = contactCms.email_card || {};
	const cHours = contactCms.hours_card || {};
	const cMap = contactCms.map || {};
	const cCommute = contactCms.commute || {};
	const commuteIcons = [
		"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M7 17h10M7 7h10M7 12h10\"/>",
		"<rect x=\"4\" y=\"3\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 11h16M12 3v8M8 19l-2 3M16 19l2 3\"/>",
		"<path d=\"M12 2a10 10 0 0 0-7.07 17.07l1.41-1.41A8 8 0 1 1 12 20v2a10 10 0 0 0 0-20z\"/>"
	];
	const commuteStyles = [
		{
			bg: "var(--color-primary-subtle)",
			col: "var(--color-primary)"
		},
		{
			bg: "var(--color-secondary-subtle)",
			col: "var(--color-secondary-dark)"
		},
		{
			bg: "var(--color-tertiary)",
			col: "var(--color-primary-dark)"
		}
	];
	const customSchema = {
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
				name: "Contact Us",
				item: "https://velpharmacycollege.com/contact-us"
			}]
		}, {
			"@type": "ContactPage",
			name: "Contact VEL Pharmacy College",
			url: "https://velpharmacycollege.com/contact-us",
			mainEntity: {
				"@type": "CollegeOrUniversity",
				name: "VEL Pharmacy College",
				telephone: "+918122613300",
				email: "principalvpc@vistas.ac.in",
				address: {
					"@type": "PostalAddress",
					streetAddress: "VMCH Campus, No.12/123, Periyapalayam Road, Velan Nagar, Manjankaranai Village, Uthukottai Taluk",
					addressLocality: "Tiruvallur District",
					addressRegion: "Tamil Nadu",
					postalCode: "601102",
					addressCountry: "IN"
				}
			}
		}]
	};
	const phoneRaw = cPhone.phone || "+91 812 261 3300";
	const phoneClean = String(phoneRaw).replace(/[^0-9+]/g, "");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"currentPage": "contact",
		"pageTitle": "Contact Us & Campus Location | VEL Pharmacy College, Manjankaranai",
		"pageDescription": "Get in touch with VEL Pharmacy College, VMCH Campus, Periyapalayam Road, Manjankaranai, Tiruvallur. Call +91 812 261 3300, email principalvpc@vistas.ac.in / vels@vistas.ac.in, or visit our green campus.",
		"canonicalUrl": "https://velpharmacycollege.com/contact-us",
		"customSchema": customSchema
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-banner" aria-label="Page Title Banner"><div class="container-wide"><div class="page-banner-box"><div class="page-banner-content"><nav class="breadcrumb" aria-label="Breadcrumbs"><a href="/">Home</a><span class="breadcrumb-separator">/</span><span class="breadcrumb-current" aria-current="page">Contact Us</span></nav><h1 class="page-title">${contactCms.banner?.title || "Contact & Campus Location"}</h1><p class="page-subtitle">${contactCms.banner?.subtitle || "We welcome prospective pharmacy students, parents, academic collaborators, and healthcare partners. Reach out to our admissions helpdesk or visit our sprawling medical campus."}</p></div><div class="page-banner-media"><div class="page-banner-img-frame"><img${addAttribute(assetUrl(contactCms.banner?.image || "assets/images/campus-front.jpg"), "src")} alt="VEL Pharmacy College Campus Location &amp; Admissions Office" class="page-banner-img" loading="eager" width="480" height="250"></div></div></div></div></section><section class="section" aria-labelledby="contactInfoHeading"><div class="container"><div class="text-center" style="max-width: 760px; margin: 0 auto 3.5rem;"><span class="section-subtitle">${cHdr.subtitle || "Get In Touch With Us"}</span><h2 class="section-title" id="contactInfoHeading">${cHdr.title || "Contact Information & Helpdesk"}</h2><p class="section-description">${cHdr.description || "Our admissions officers and campus administrators are available to assist you with course inquiries, campus visits, hostel bookings, and admission guidance."}</p></div><div class="contact-info-grid"><div class="contact-info-card fade-up"><div class="contact-icon-bubble" style="background: var(--color-primary-subtle); color: var(--color-primary);"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div><h3 class="contact-info-title">${cAddr.title || "Campus Location"}</h3><p class="contact-info-text"><strong>${cAddr.institution || "VEL Pharmacy College"}</strong><br>${cAddr.address || "Vels Medical College & Hospital Campus (VMCH), No.12/123, Periyapalayam Road, Velan Nagar, Manjankaranai Village, Uthukottai Taluk, Tiruvallur District – 601102, Tamil Nadu."}</p><span class="contact-badge-pill" style="background: #1E6A4D; color: #F5F7F4;">${cAddr.badge || "📍 Near VMCH Hospital Gate"}</span></div><div class="contact-info-card fade-up delay-1"><div class="contact-icon-bubble" style="background: #D6B56D; color: #1E6A4D;"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div><h3 class="contact-info-title">${cPhone.title || "Phone & Admissions"}</h3><p class="contact-info-text">${cPhone.label || "Direct Admissions Line:"}<br><a${addAttribute(`tel:${phoneClean}`, "href")} style="font-size: 1.25rem; font-weight: 800; color: #1E6A4D; display: block; margin: 0.5rem 0; text-decoration: none;">${phoneRaw}</a>${cPhone.hours || "Available All 7 Days (Mon–Sun): 8:00 AM – 6:00 PM for all admission queries & campus visits."}</p><span class="contact-badge-pill" style="background: #D6B56D; color: #1E6A4D; font-weight: 700;">${cPhone.badge || "🛡️ Anti-Ragging: 1800-180-5522"}</span></div><div class="contact-info-card fade-up delay-2"><div class="contact-icon-bubble" style="background: #D6B56D; color: #1E6A4D;"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div><h3 class="contact-info-title">${cEmail.title || "Email Correspondence"}</h3><p class="contact-info-text"><span style="font-weight: 700; color: #1E6A4D;">Official College &amp; Principal Email:</span><br><a href="mailto:principalvpc@vistas.ac.in" style="font-size: 1.05rem; font-weight: 750; color: var(--color-primary); display: block; margin: 0.35rem 0 0.65rem; text-decoration: none;">principalvpc@vistas.ac.in</a><span style="font-weight: 600; color: #4A5568;">Admissions &amp; University Inquiries:</span><br><a href="mailto:vels@vistas.ac.in" style="font-size: 0.95rem; font-weight: 650; color: var(--color-primary); display: block; margin: 0.25rem 0 0.65rem; text-decoration: none;">vels@vistas.ac.in</a>${cEmail.website && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`
                Official Institution Website:<br><strong>${cEmail.website}</strong>` })}`}</p><span class="contact-badge-pill" style="background: #D6B56D; color: #1E6A4D; font-weight: 700;">${cEmail.badge || "⚡ Reply Within 24 Business Hours"}</span></div><div class="contact-info-card fade-up delay-3"><div class="contact-icon-bubble" style="background: #1E6A4D; color: #F5F7F4;"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg></div><h3 class="contact-info-title">${cHours.title || "Visiting & Office Hours"}</h3><p class="contact-info-text"><strong>${cHours.weekday || "Monday – Sunday : 8:00 AM – 6:00 PM"}</strong>${cHours.saturday && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<br><strong>${cHours.saturday}</strong>` })}`}${cHours.sunday && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<br><span style="color: #1E6A4D; font-weight: 650; display: inline-block; margin-top: 0.35rem;">${cHours.sunday}</span>` })}`}</p><span class="contact-badge-pill" style="background: #1E6A4D; color: #F5F7F4;">${cHours.badge || "🚶 Campus Tours Welcome"}</span></div></div><!-- SECTION 2: MAP & DIRECT CONTACT FORM --><div class="contact-hub-grid"><div class="contact-hub-card fade-up"><div class="contact-hub-header"><h3><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>${cMap.title || "Interactive Campus Map"}</h3><p>${cMap.subtitle || "Located within the 150+ Acre Vels Medical College & Hospital (VMCH) Campus, Manjankaranai"}</p></div><div class="contact-map-wrapper"><iframe${addAttribute(cMap.embed_url || "https://maps.google.com/maps?q=13.2672470,80.1242831&t=m&z=16&output=embed&iwloc=near", "src")} title="VEL Pharmacy College Location at Vels Medical College &amp; Hospital Campus (VMCH)" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><div class="contact-map-footer"><div style="font-size: 0.85rem; color: var(--color-text-muted);">📍 <strong>GPS:</strong> ${cMap.gps || "13.2672470° N, 80.1242831° E • Periyapalayam High Road"}</div><a${addAttribute(cMap.direction_link || "https://maps.google.com/?q=13.2672470,80.1242831", "href")} target="_blank" rel="noopener" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;"><span>Get Directions</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg></a></div></div><div class="contact-hub-card fade-up delay-1"><div class="contact-hub-header"><h3><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>Send Us a Direct Message</h3><p>Our admissions counselors will review your inquiry and respond within 24 hours.</p></div>${contactSubmitted && renderTemplate`<div style="margin: 1.5rem 2.25rem 0; background: #F5F7F4; border: 1px solid #D6B56D; color: #1E6A4D; padding: 1rem 1.25rem; border-radius: var(--radius-md); font-size: 0.95rem;"><strong>Thank You!</strong> Your message has been received. Our admissions team will reach out to you shortly.</div>`}<form action="/contact-us" method="POST" class="contact-form-body"><input type="hidden" name="contact_message_submit" value="1"><div class="form-group"><label for="contact_name">Your Full Name <span style="color: #D6B56D;">*</span></label><div class="form-input-wrapper"><span class="form-input-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span><input type="text" id="contact_name" name="contact_name" required placeholder="Enter your full name" class="form-control-custom"></div></div><div class="form-row-dual"><div class="form-group"><label for="contact_email">Email Address <span style="color: #D6B56D;">*</span></label><div class="form-input-wrapper"><span class="form-input-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></span><input type="email" id="contact_email" name="contact_email" required placeholder="you@domain.com" class="form-control-custom"></div></div><div class="form-group"><label for="contact_phone">Phone Number <span style="color: #D6B56D;">*</span></label><div class="form-input-wrapper"><span class="form-input-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></span><input type="tel" id="contact_phone" name="contact_phone" required placeholder="+91 98765 43210" class="form-control-custom"></div></div></div><div class="form-group"><label for="contact_subject">Subject / Topic of Inquiry</label><select id="contact_subject" name="contact_subject" class="form-control-custom no-icon"><option value="admissions">B.Pharm Admission 2027-28</option><option value="eligibility">Eligibility &amp; Merit Criteria</option><option value="fee">Fee Structure &amp; Scholarships</option><option value="hostel">Hostel &amp; Accommodation Inquiries</option><option value="transport">Bus Routes &amp; Transportation</option><option value="other">General Inquiries / Campus Visit</option></select></div><div class="form-group"><label for="contact_message">Message <span style="color: #D6B56D;">*</span></label><textarea id="contact_message" name="contact_message" rows="3" required placeholder="Write your question or request here..." class="form-control-custom no-icon" style="resize: vertical;"></textarea></div><div style="margin-top: 0.5rem;"><button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; padding: 0.9rem 1.5rem; font-size: 1rem; font-weight: 700;"><span>Submit Inquiry</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></button></div><div style="text-align: center; font-size: 0.8rem; color: var(--color-text-light);">🔒 Your information is secure and confidential.</div></form></div></div></div></section><section class="section" aria-labelledby="howToReachHeading" style="background: #FFFFFF; padding-bottom: 5.5rem;"><div class="container"><div class="text-center" style="max-width: 760px; margin: 0 auto 3.5rem;"><span class="section-subtitle">${cCommute.subtitle || "Travel & Commute Guide"}</span><h2 class="section-title" id="howToReachHeading">${cCommute.title || "How to Reach Our Campus"}</h2><p class="section-description">${cCommute.description || "Conveniently connected by road, bus routes, and suburban rail networks across the Chennai Metropolitan and Tiruvallur regions."}</p></div><div class="commute-grid">${(cCommute.cards || []).map((cCard, cIdx) => {
		const style = commuteStyles[cIdx % 3];
		return renderTemplate`<div${addAttribute(`commute-card fade-up ${cIdx === 1 ? "delay-1" : cIdx === 2 ? "delay-2" : ""}`, "class")}><div class="commute-icon"${addAttribute(`background: ${style.bg}; color: ${style.col};`, "style")}><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2">${unescapeHTML(commuteIcons[cIdx % 3])}</svg></div><h3 class="commute-title">${cCard.title || ""}</h3><p class="commute-text">${cCard.desc || ""}</p><span class="commute-chip">${cCard.chip || ""}</span></div>`;
	})}</div></div></section>` })}`;
}, "/src/pages/contact-us.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/contact-us.astro";
var $$url = "/contact-us";
// \0virtual:astro:page:src/pages/contact-us@_@astro
var page = () => contact_us_exports;
export { page };
