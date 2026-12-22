import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, L as unescapeHTML, M as maybeRenderHead, j as renderTemplate } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import "./compiler_CF8_Bymz.mjs";
import { l as getPageContent, n as assetUrl, o as getFaculties, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/faculties.astro
var faculties_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Faculties,
	file: () => $$file,
	url: () => $$url
});
var $$Faculties = createComponent(async ($$result, $$props, $$slots) => {
	const [facultiesRaw, facPageCms] = await Promise.all([getFaculties(), getPageContent("faculties_page")]);
	function getCleanFacultyName(name) {
		return (name || "").trim().replace(/^(Dr\.|Mrs\.|Mr\.|Ms\.|Prof\.)\s*/i, "").trim();
	}
	const faculties = facultiesRaw.map((f) => ({
		...f,
		image: f.image ? assetUrl(f.image) : "",
		specializations: Array.isArray(f.specializations) ? f.specializations : [],
		subjects: Array.isArray(f.subjects) ? f.subjects : [],
		achievements: Array.isArray(f.achievements) ? f.achievements : []
	})).sort((a, b) => getCleanFacultyName(a.name || "").localeCompare(getCleanFacultyName(b.name || ""), void 0, { sensitivity: "base" }));
	const banner = facPageCms.banner || {};
	const availableLetters = /* @__PURE__ */ new Set();
	const deptCounts = {};
	let docCount = 0;
	for (const f of faculties) {
		const clean = getCleanFacultyName(f.name || "");
		if (clean) availableLetters.add(clean[0].toUpperCase());
		const d = f.dept_slug || "other";
		deptCounts[d] = (deptCounts[d] || 0) + 1;
		if (f.is_doctorate) docCount++;
	}
	const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
	function deptColor(slug) {
		switch (slug) {
			case "pharmaceutics":
			case "pharmacognosy":
			case "practice": return "#D6B56D";
			default: return "#1E6A4D";
		}
	}
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"currentPage": "faculties",
		"pageTitle": "Faculty Directory & Academic Mentors | VEL Pharmacy College",
		"pageDescription": "Meet the esteemed pharmacy educators and research mentors at VEL Pharmacy College, led by Principal Dr. G. Saravanan. Doctorate professors, dedicated researchers, and PCI-approved cadre.",
		"canonicalUrl": "https://velpharmacycollege.com/faculties",
		"customSchema": {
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
				name: "Faculty Directory",
				item: "https://velpharmacycollege.com/faculties"
			}]
		}
	}, { "default": ($$result) => renderTemplate`<link rel="stylesheet" href="/assets/css/faculty-modern.css">${maybeRenderHead($$result)}<section class="page-banner" aria-label="Page Title Banner"><div class="container-wide"><div class="page-banner-box"><div class="page-banner-content"><nav class="breadcrumb" aria-label="Breadcrumbs"><a href="/">Home</a><span class="breadcrumb-separator">/</span><span class="breadcrumb-current" aria-current="page">Faculty Directory</span></nav><h1 class="page-title">${banner.title || "Faculty Directory & Academic Mentors"}</h1><p class="page-subtitle">${banner.subtitle || "Guided by seasoned pharmaceutical academicians, doctoral researchers, and industrial clinicians committed to individualized laboratory mentorship and scholarly distinction."}</p></div><div class="page-banner-media"><div class="page-banner-img-frame"><img${addAttribute(assetUrl(banner.image || "assets/images/Group_pic.jpg"), "src")}${addAttribute(banner.title || "Faculty Directory", "alt")} class="page-banner-img" loading="eager" width="480" height="250"></div></div></div></div></section><section class="faculty-controls-section" aria-label="Search and Filter Faculty"><div class="faculty-controls-wrapper"><div class="faculty-search-row"><div class="faculty-search-box"><svg class="faculty-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg><input type="search" id="facultySearchInput" class="faculty-search-input" placeholder="Search by faculty name..." autocomplete="off" aria-label="Search faculty members by name"><button type="button" id="facultySearchClear" class="faculty-search-clear" aria-label="Clear search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div></div><div class="faculty-alphabet-bar" role="tablist" aria-label="Filter Faculty Alphabetically"><button type="button" class="faculty-alpha-btn active" data-letter="all" role="tab" aria-selected="true">All</button>${alphabet.map((char) => {
		const hasFac = availableLetters.has(char);
		return renderTemplate`<button type="button"${addAttribute(`faculty-alpha-btn ${!hasFac ? "is-empty" : ""}`, "class")}${addAttribute(char, "data-letter")}${addAttribute(!hasFac, "disabled")}${addAttribute(!hasFac ? `No faculty starting with ${char}` : void 0, "title")}>${char}</button>`;
	})}</div></div></section><section class="faculty-grid-section" aria-label="Faculty Directory Grid"><div class="container-wide"><div class="faculty-cards-grid" id="facultyGridContainer">${faculties.map((fac, index) => {
		const cleanName = getCleanFacultyName(fac.name || "");
		const firstChar = cleanName ? cleanName[0].toUpperCase() : "";
		const initials = cleanName.split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join("").slice(0, 2);
		const deptBorder = deptColor(fac.dept_slug || "");
		return renderTemplate`<div class="modern-faculty-card fade-up"${addAttribute(index, "data-index")}${addAttribute(fac.id || "", "data-id")}${addAttribute(fac.dept_slug || "", "data-dept")}${addAttribute(fac.is_doctorate ? "true" : "false", "data-doctorate")}${addAttribute(firstChar, "data-initial")}${addAttribute(`${fac.name || ""} ${cleanName}`.toLowerCase(), "data-name")}${addAttribute(`--dept-accent: ${deptBorder};`, "style")}><div class="faculty-card-media" tabindex="0" role="button" aria-haspopup="dialog"${addAttribute(`Click photo to view complete academic profile for ${fac.name || ""}`, "aria-label")} title="Click photo to view complete profile">${fac.image ? renderTemplate`<img${addAttribute(fac.image, "src")}${addAttribute(`${fac.name || ""} - ${fac.designation || ""}`, "alt")} class="faculty-card-img" loading="lazy" width="360" height="450">` : renderTemplate`<div class="faculty-monogram-avatar"${addAttribute(`background: ${deptBorder};`, "style")}><span class="faculty-monogram-initials">${initials}</span><svg class="faculty-monogram-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg></div>`}</div><div class="faculty-card-body"><h2 class="faculty-card-name">${fac.name || ""}</h2><div class="faculty-card-designation">${fac.designation || ""}</div><div class="faculty-card-qual"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #1E6A4D; flex-shrink: 0; margin-top: 2px;"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg><div><strong>Qual:</strong> ${fac.qualification || ""}</div></div><div class="faculty-specialty-tags">${fac.specializations.slice(0, 2).map((spec) => renderTemplate`<span class="faculty-tag-pill">${spec}</span>`)}</div><div class="faculty-card-footer"><button type="button" class="btn-open-dossier"${addAttribute(`Open detailed card for ${fac.name || ""}`, "aria-label")}><span>View Full Details</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></button></div></div></div>`;
	})}<div id="facultyNoResults" class="faculty-no-results" style="display: none;"><svg class="no-results-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg><h3 class="no-results-title">No Faculty Members Found</h3><p class="no-results-text">We couldn't find any faculty members matching your search criteria. Please adjust your name search or letter filter.</p><button type="button" id="resetFiltersBtn" class="btn btn-primary" style="padding: 0.6rem 1.5rem; font-size: 0.875rem;">Reset All Filters</button></div></div></div></section><div id="facultyPopCardModal" class="faculty-popcard-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalFacultyName" aria-hidden="true"><div class="faculty-modal-dossier" id="modalDossierCard"><div class="faculty-modal-topbar"><div class="modal-brand-badge"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg><span>VEL Pharmacy College &bull; Faculty Dossier</span></div><button type="button" class="modal-close-btn" id="modalCloseBtn" aria-label="Close Profile Card (Esc)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div><div class="faculty-modal-scroll"><div class="modal-profile-header"><div class="modal-photo-column"><div class="modal-photo-frame" id="modalPhotoContainer"><img src="" alt="" id="modalFacultyImg" class="modal-photo-img"><div id="modalMonogramAvatar" class="faculty-monogram-avatar" style="display: none; width: 130px; height: 130px;"><span class="faculty-monogram-initials" style="font-size: 2.5rem;" id="modalMonogramText"></span></div></div><div class="modal-cadre-tag" id="modalCadreTag">PCI Recognized Educator</div></div><div class="modal-meta-column"><div class="modal-dept-label" id="modalDeptLabel">Department of Pharmaceutical Chemistry</div><h2 class="modal-faculty-name" id="modalFacultyName">Dr. G. Saravanan</h2><div class="modal-faculty-designation" id="modalFacultyDesignation">Professor &amp; Principal</div><div class="modal-metric-chips"><div class="modal-chip"><svg class="modal-chip-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg><span id="modalFacultyQual">M. Pharm., Ph.D., FAPP</span></div><div class="modal-chip"><svg class="modal-chip-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg><span id="modalFacultyExp">18.5 Years Teaching Experience</span></div><div class="modal-chip"><svg class="modal-chip-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg><span>PCI Approved Cadre</span></div></div><div class="modal-section-title"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-primary);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg><span>Academic Biography &amp; Professional Profile</span></div><p class="modal-bio-text" id="modalFacultyBio"></p></div></div><div><div class="modal-section-title"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-secondary);"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg><span>Areas of Research Specialization</span></div><div class="modal-specializations-grid" id="modalSpecializations"></div></div><div><div class="modal-section-title"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #1E6A4D;"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg><span>Curricular Teaching &amp; Laboratory Mentorship</span></div><div class="modal-courses-list" id="modalCourses"></div></div><div><div class="modal-section-title"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #D6B56D;"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg><span>Research Accomplishments &amp; Key Honors</span></div><ul style="padding-left: 1.25rem; font-size: 0.95rem; color: #1E6A4D; line-height: 1.7;" id="modalAchievements"></ul></div><div class="modal-contact-strip"><div class="modal-contact-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg><span id="modalFacultyOffice">Administrative Wing, Room 101</span></div><div class="modal-contact-item" id="modalFacultyEmailContainer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg><a href="#" id="modalFacultyEmailLink" style="color: var(--color-primary); font-weight: 600; text-decoration: underline;"><span id="modalFacultyEmail">principal@velpharmacycollege.com</span></a></div></div></div><div class="faculty-modal-footer"><div class="modal-nav-group"><button type="button" class="modal-nav-btn" id="modalPrevBtn" aria-label="View Previous Faculty"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg><span>Previous Faculty</span></button><button type="button" class="modal-nav-btn" id="modalNextBtn" aria-label="View Next Faculty"><span>Next Faculty</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></button></div><div class="modal-cta-group"><a href="/enquiry" class="btn btn-primary" style="padding: 0.55rem 1.25rem; font-size: 0.875rem; border-radius: var(--radius-full);"><span>Inquire for Admission &bull; 2027–2028</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a></div></div></div></div><section class="section" style="padding-top: 1.5rem; padding-bottom: 5.5rem; background: #FFFFFF;" aria-label="Faculty Mentorship"><div class="container" style="max-width: 1080px;"><div style="background: #1E6A4D; color: #F5F7F4; border-radius: 24px; padding: 4.5rem 2.5rem; text-align: center; box-shadow: 0 20px 45px -10px rgba(15, 23, 42, 0.2); border: 2px solid #D6B56D; position: relative; overflow: hidden;"><div style="display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); padding: 0.35rem 1rem; border-radius: 9999px; margin-bottom: 1.25rem; color: #D6B56D; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">★ Individualized Research &amp; Clinical Mentorship</div><h2 style="font-family: var(--font-heading); font-size: clamp(2rem, 3.5vw, 2.75rem); color: #F5F7F4; margin-bottom: 1.25rem; line-height: 1.2;">Learn Under National Scholars &amp; Pharmacy Researchers</h2><p style="font-size: 1.1rem; color: #F5F7F4; line-height: 1.7; margin-bottom: 2.25rem; max-width: 780px; margin-left: auto; margin-right: auto;">At VEL Pharmacy College, academic mentors do not simply lecture—they guide clinical rounds, mentor research publications, train students in modern analytical instrumentation, and provide focused coaching for GPAT and international licensing examinations.</p><div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;"><a href="/enquiry" class="btn" style="background: #D6B56D; color: #1E6A4D; font-weight: 700; padding: 0.85rem 2rem; border-radius: var(--radius-full); box-shadow: 0 4px 15px rgba(217, 119, 6, 0.4);"><span>Apply for B.Pharm 2027–2028</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a><a href="/contact-us" class="btn" style="background: rgba(255,255,255,0.15); color: #F5F7F4; font-weight: 600; padding: 0.85rem 1.75rem; border-radius: var(--radius-full); border: 1px solid rgba(255,255,255,0.3);"><span>Schedule Campus Visit</span></a></div></div></div></section><script id="facultyDataJson" type="application/json">${unescapeHTML(JSON.stringify(faculties))}<\/script><script>
    const facultyData = JSON.parse(document.getElementById('facultyDataJson').textContent || '[]');

    document.addEventListener('DOMContentLoaded', () => {
      let currentActiveIndex = 0;
      let activeFilterLetter = 'all';
      let onlyDoctorates = false;
      let searchQuery = '';

      const searchInput = document.getElementById('facultySearchInput');
      const searchClear = document.getElementById('facultySearchClear');
      const toggleDocBtn = document.getElementById('toggleDoctorates');
      const alphaBtns = document.querySelectorAll('.faculty-alpha-btn');
      const cards = document.querySelectorAll('.modern-faculty-card');
      const counterBadge = document.getElementById('facultyCounterBadge');
      const noResultsBox = document.getElementById('facultyNoResults');
      const resetFiltersBtn = document.getElementById('resetFiltersBtn');

      const modal = document.getElementById('facultyPopCardModal');
      const modalCloseBtn = document.getElementById('modalCloseBtn');
      const modalPrevBtn = document.getElementById('modalPrevBtn');
      const modalNextBtn = document.getElementById('modalNextBtn');

      const modalFacultyImg = document.getElementById('modalFacultyImg');
      const modalMonogramAvatar = document.getElementById('modalMonogramAvatar');
      const modalMonogramText = document.getElementById('modalMonogramText');
      const modalDeptLabel = document.getElementById('modalDeptLabel');
      const modalFacultyName = document.getElementById('modalFacultyName');
      const modalFacultyDesignation = document.getElementById('modalFacultyDesignation');
      const modalFacultyQual = document.getElementById('modalFacultyQual');
      const modalFacultyExp = document.getElementById('modalFacultyExp');
      const modalCadreTag = document.getElementById('modalCadreTag');
      const modalFacultyBio = document.getElementById('modalFacultyBio');
      const modalSpecializations = document.getElementById('modalSpecializations');
      const modalCourses = document.getElementById('modalCourses');
      const modalAchievements = document.getElementById('modalAchievements');
      const modalFacultyOffice = document.getElementById('modalFacultyOffice');
      const modalFacultyEmail = document.getElementById('modalFacultyEmail');
      const modalFacultyEmailLink = document.getElementById('modalFacultyEmailLink');
      const modalFacultyEmailContainer = document.getElementById('modalFacultyEmailContainer');

      function applyFilters() {
        let visibleCount = 0;
        cards.forEach((card) => {
          const initial = card.getAttribute('data-initial') || '';
          const name = (card.getAttribute('data-name') || '').toLowerCase();
          const isDoc = card.getAttribute('data-doctorate') === 'true';

          const matchesLetter = activeFilterLetter === 'all' || initial === activeFilterLetter;
          const matchesDoc = !onlyDoctorates || isDoc;
          const matchesSearch = !searchQuery || name.includes(searchQuery);

          if (matchesLetter && matchesDoc && matchesSearch) {
            card.style.display = 'flex';
            visibleCount++;
          } else {
            card.style.display = 'none';
          }
        });
        if (counterBadge) counterBadge.textContent = \`Showing \${visibleCount} Faculty\`;
        if (noResultsBox) noResultsBox.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = e.target.value.trim().toLowerCase();
          if (searchClear) searchClear.style.display = searchQuery ? 'block' : 'none';
          applyFilters();
        });
        if (searchClear) {
          searchClear.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            searchClear.style.display = 'none';
            searchInput.focus();
            applyFilters();
          });
        }
      }

      if (toggleDocBtn) {
        toggleDocBtn.addEventListener('click', () => {
          onlyDoctorates = !onlyDoctorates;
          toggleDocBtn.classList.toggle('active', onlyDoctorates);
          toggleDocBtn.setAttribute('aria-pressed', onlyDoctorates ? 'true' : 'false');
          applyFilters();
        });
      }

      alphaBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('is-empty')) return;
          alphaBtns.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
          activeFilterLetter = btn.getAttribute('data-letter');
          applyFilters();
        });
      });

      if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
          activeFilterLetter = 'all';
          onlyDoctorates = false;
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          if (searchClear) searchClear.style.display = 'none';
          alphaBtns.forEach((b) => {
            const isAll = b.getAttribute('data-letter') === 'all';
            b.classList.toggle('active', isAll);
            b.setAttribute('aria-selected', isAll ? 'true' : 'false');
          });
          applyFilters();
        });
      }

      function openFacultyPopCard(index) {
        const data = facultyData[index];
        if (!data) return;
        currentActiveIndex = index;

        modalFacultyName.textContent = data.name;
        modalFacultyDesignation.textContent = data.designation;
        modalDeptLabel.textContent = data.department;
        modalFacultyQual.textContent = data.qualification;
        modalFacultyExp.textContent = \`\${data.experience} Experience\`;
        modalCadreTag.textContent = data.cadre || 'PCI Approved Faculty';
        modalFacultyBio.textContent = data.description;
        modalFacultyOffice.textContent = data.office || 'Main Pharmacy Block';

        if (data.email && data.email.trim() !== '') {
          modalFacultyEmail.textContent = data.email;
          modalFacultyEmailLink.href = \`mailto:\${data.email}\`;
          if (modalFacultyEmailContainer) modalFacultyEmailContainer.style.display = 'flex';
        } else if (modalFacultyEmailContainer) {
          modalFacultyEmailContainer.style.display = 'none';
        }

        if (data.image && data.image.trim() !== '') {
          const cardImg = document.querySelector(\`.modern-faculty-card[data-index="\${index}"] .faculty-card-img\`);
          modalFacultyImg.src = cardImg ? cardImg.src : data.image;
          modalFacultyImg.alt = \`\${data.name} - \${data.designation}\`;
          modalFacultyImg.style.display = 'block';
          modalMonogramAvatar.style.display = 'none';
        } else {
          modalFacultyImg.style.display = 'none';
          modalMonogramAvatar.style.display = 'flex';
          const cleanName = data.name.replace(/Dr\\.|Mrs\\.|Mr\\.|Ms\\./gi, '').trim();
          const initials = cleanName.split(' ').filter((p) => p.length > 0).map((p) => p[0].toUpperCase()).join('');
          modalMonogramText.textContent = initials.slice(0, 2);
        }

        modalSpecializations.innerHTML = '';
        (data.specializations || []).forEach((spec) => {
          const badge = document.createElement('span');
          badge.className = 'modal-spec-badge';
          badge.textContent = spec;
          modalSpecializations.appendChild(badge);
        });

        modalCourses.innerHTML = '';
        (data.subjects || []).forEach((sub) => {
          const item = document.createElement('div');
          item.className = 'modal-course-item';
          item.innerHTML = \`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>\${sub}</span>\`;
          modalCourses.appendChild(item);
        });

        modalAchievements.innerHTML = '';
        (data.achievements || []).forEach((ach) => {
          const li = document.createElement('li');
          li.style.marginBottom = '0.5rem';
          li.textContent = ach;
          modalAchievements.appendChild(li);
        });

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => { if (modalCloseBtn) modalCloseBtn.focus(); }, 100);
      }

      function closeFacultyPopCard() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }

      function navigateFaculty(direction) {
        let nextIndex = currentActiveIndex + direction;
        if (nextIndex < 0) nextIndex = facultyData.length - 1;
        if (nextIndex >= facultyData.length) nextIndex = 0;
        openFacultyPopCard(nextIndex);
      }

      if (modalPrevBtn) modalPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateFaculty(-1); });
      if (modalNextBtn) modalNextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigateFaculty(1); });
      if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeFacultyPopCard);
      modal.addEventListener('click', (e) => { if (e.target === modal) closeFacultyPopCard(); });
      document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeFacultyPopCard();
        else if (e.key === 'ArrowLeft') navigateFaculty(-1);
        else if (e.key === 'ArrowRight') navigateFaculty(1);
      });

      cards.forEach((card) => {
        const index = parseInt(card.getAttribute('data-index'), 10);
        const media = card.querySelector('.faculty-card-media');
        const dossierBtn = card.querySelector('.btn-open-dossier');
        if (media) {
          media.addEventListener('click', (e) => { e.stopPropagation(); openFacultyPopCard(index); });
          media.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); openFacultyPopCard(index); }
          });
        }
        if (dossierBtn) {
          dossierBtn.addEventListener('click', (e) => { e.stopPropagation(); openFacultyPopCard(index); });
        }
      });
    });
  <\/script>` })}`;
}, "/src/pages/faculties.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/faculties.astro";
var $$url = "/faculties";
// \0virtual:astro:page:src/pages/faculties@_@astro
var page = () => faculties_exports;
export { page };
