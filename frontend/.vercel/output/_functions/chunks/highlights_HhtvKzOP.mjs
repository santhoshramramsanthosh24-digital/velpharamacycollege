import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { C as renderComponent, I as addAttribute, M as maybeRenderHead, j as renderTemplate } from "./sequence_CCtm1Oa1.mjs";
import { t as createComponent } from "./astro-component_Bph-jfoY.mjs";
import { t as createAstro } from "./compiler_CF8_Bymz.mjs";
import { l as getPageContent, n as assetUrl, s as getHighlights, t as $$BaseLayout } from "./BaseLayout_CTTfg6sU.mjs";
// src/pages/highlights.astro
var highlights_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Highlights,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://velpharmacycollege.com");
var $$Highlights = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Highlights;
	const [highlightsCms, strapiHighlights] = await Promise.all([getPageContent("highlights"), getHighlights()]);
	const hlBanner = highlightsCms.banner || {};
	highlightsCms.intro;
	const highlightsData = Array.isArray(strapiHighlights) && strapiHighlights.length > 0 ? strapiHighlights : Array.isArray(highlightsCms.items) && highlightsCms.items.length > 0 ? highlightsCms.items : [
		{
			id: "pci-approval",
			slug: "pci-approval",
			category: "pci",
			category_name: "Statutory Accreditation",
			badge: "PCI Approved • 2024–2028",
			circular_no: "Ref: PCI/VPC/APP-2024/091",
			date: "July 15, 2024",
			title: "PCI Statutory Approval & Degree Sanction",
			notice_image: "assets/images/campus-front.jpg",
			summary: "Official grant of approval under Section 12 of the Pharmacy Act, 1948 by the Pharmacy Council of India for conducting the 4-Year B.Pharm degree program under VISTAS Deemed University at VMCH Campus.",
			primary_btn_text: "About Heritage",
			primary_btn_link: "/about-us"
		},
		{
			id: "nep-curriculum",
			slug: "nep-curriculum",
			category: "curriculum",
			category_name: "Curriculum Innovation",
			badge: "193 Credits • NEP 2020 Framework",
			circular_no: "Gazette Ref: PCI-NEP/BPHARM/2026",
			date: "August 22, 2024",
			title: "NEP 2020 Curriculum with Integrated Python & AI",
			notice_image: "assets/images/pharmacy-lab-main.jpg",
			summary: "Official rollout of the NEP 2020 CBCS curriculum integrating Python Programming, Machine Learning, Clinical AI drug design, and 240 hours of practical hospital/industrial internships.",
			primary_btn_text: "View Syllabus",
			primary_btn_link: "/courses"
		},
		{
			id: "hospital-rounds",
			slug: "hospital-rounds",
			category: "infrastructure",
			category_name: "Clinical Training & Hospital",
			badge: "300+ Bed Teaching Hospital",
			circular_no: "Circular: VMCH/CLIN-PHARM/2024-25",
			date: "September 10, 2024",
			title: "VMCH Teaching Hospital Clinical Rotations Agreement",
			notice_image: "assets/images/hospital-facility.jpg",
			summary: "Direct bedside clinical training at the on-campus 300+ bed VMCH Medical College Hospital covering inpatient pharmacy dispensation, therapeutic drug monitoring, and surgical ICU ward rounds.",
			primary_btn_text: "Hospital Training",
			primary_btn_link: "/facilities#hospital"
		},
		{
			id: "research-labs",
			slug: "research-labs",
			category: "infrastructure",
			category_name: "Research Laboratories",
			badge: "Central Analytical Facility",
			circular_no: "Notice: VPC/R&D-FACILITY/2024",
			date: "October 05, 2024",
			title: "Central Analytical & HPLC Instrumentation Suites",
			notice_image: "assets/images/research-lab-modern.jpg",
			summary: "High-precision analytical laboratories equipped with Shimadzu HPLC, double-beam UV-Vis spectrophotometers, dissolution apparatus, and digital molecular modeling suites.",
			primary_btn_text: "Lab Facilities",
			primary_btn_link: "/facilities"
		},
		{
			id: "analysis-lab",
			slug: "analysis-lab",
			category: "infrastructure",
			category_name: "Research Laboratories",
			badge: "Titration & Purity Testing",
			circular_no: "Circular: VPC/LAB-ANALYSIS/2024",
			date: "November 12, 2024",
			title: "Pharmaceutical Analysis & Quality Control Lab",
			notice_image: "assets/images/IMG_0127-scaled.jpg",
			summary: "Dedicated pharmaceutical analysis facility certified for API assay, volumetric titration, limit testing, pharmacopoeial purity profiling, and digital spectrophotometric analysis.",
			primary_btn_text: "Analysis Lab",
			primary_btn_link: "/facilities"
		},
		{
			id: "pilot-plant",
			slug: "pilot-plant",
			category: "infrastructure",
			category_name: "Research Laboratories",
			badge: "Pilot Formulation Plant",
			circular_no: "Circular: VPC/PILOT-PLANT/2024",
			date: "December 02, 2024",
			title: "Industrial Pilot Plant & Formulation Machine Room",
			notice_image: "assets/images/IMG_0113-1-scaled.jpg",
			summary: "Commercial formulation plant with rotary tablet punching machines, fluid bed dryers, multi-stage dissolution testers, disintegration units, and GMP blister packaging mockups.",
			primary_btn_text: "Machine Room",
			primary_btn_link: "/facilities"
		},
		{
			id: "pharmacology-lab",
			slug: "pharmacology-lab",
			category: "infrastructure",
			category_name: "Research Laboratories",
			badge: "Simulation & Bio-Screening",
			circular_no: "Circular: VPC/PHARM-HAP/2024",
			date: "January 18, 2025",
			title: "Pharmacology & In-Silico Simulation Suites",
			notice_image: "assets/images/IMG_0147-1-scaled.jpg",
			summary: "Interactive pharmacology laboratory combining human skeletal/physiological anatomical systems with computerized animal-free simulation software and digital kymograph recordings.",
			primary_btn_text: "Pharmacology",
			primary_btn_link: "/facilities"
		},
		{
			id: "pharmacognosy-museum",
			slug: "pharmacognosy-museum",
			category: "infrastructure",
			category_name: "Research Laboratories",
			badge: "Herbal Drug Repository",
			circular_no: "Circular: VPC/HERBAL-MED/2024",
			date: "February 14, 2025",
			title: "Pharmacognosy Herbarium & Botanical Museum",
			notice_image: "assets/images/IMG_0117-scaled.jpg",
			summary: "Natural product research repository hosting over 250 authenticated medicinal plant specimens, Soxhlet extraction units, rotary evaporators, and an on-campus botanical garden.",
			primary_btn_text: "Botanical Lab",
			primary_btn_link: "/facilities"
		},
		{
			id: "pharmacists-day-2026",
			slug: "pharmacists-day-2026",
			category: "concluded",
			category_name: "Concluded Event Highlight",
			badge: "Concluded • Sep 25, 2026",
			circular_no: "Event Report: VPC/WPD-2026/01",
			date: "September 25, 2026",
			title: "World Pharmacists Day 2026 & White Coat Ceremony",
			notice_image: "assets/images/seminar-hall.jpg",
			summary: "Commemoration of World Pharmacists Day 2026 featuring the B.Pharm White Coat investiture ceremony, recitation of the Pharmacist Oath, and academic excellence merit awards.",
			primary_btn_text: "Leadership",
			primary_btn_link: "/leadership"
		},
		{
			id: "cadd-masterclass-2026",
			slug: "cadd-masterclass-2026",
			category: "concluded",
			category_name: "Concluded Event Highlight",
			badge: "Concluded • Oct 15, 2026",
			circular_no: "Event Report: VPC/CADD-WRK/2026",
			date: "October 15, 2026",
			title: "Industry Masterclass on CADD & Molecular Docking",
			notice_image: "assets/images/computer-lab.jpg",
			summary: "Hands-on computational drug design workshop conducted in the digital laboratory covering PyMOL macromolecule modeling, AutoDock Vina simulations, and SwissADME screenings.",
			primary_btn_text: "Computer Lab",
			primary_btn_link: "/facilities"
		}
	];
	const activeFilter = (Astro.url.searchParams.get("filter") || "all").trim().toLowerCase();
	const counts = {
		all: highlightsData.length,
		concluded: 0,
		pci: 0,
		curriculum: 0,
		infrastructure: 0
	};
	for (const h of highlightsData) {
		const c = h.category || "";
		if (c in counts) counts[c]++;
	}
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
			name: "Highlights & Circulars",
			item: "https://velpharmacycollege.com/highlights"
		}]
	};
	function linkHref(url, fallback = "/enquiry") {
		if (!url) return fallback;
		return url.startsWith("/") || url.startsWith("http") ? url : `/${url}`;
	}
	function parseHighlightDate(dateStr) {
		const s = String(dateStr || "").trim();
		const parsed = Date.parse(s);
		if (!Number.isNaN(parsed)) {
			const dt = new Date(parsed);
			return {
				day: String(dt.getDate()).padStart(2, "0"),
				month: [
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
				][dt.getMonth()],
				year: String(dt.getFullYear())
			};
		}
		const yrMatch = s.match(/(20\d{2})/);
		return {
			day: "01",
			month: "VPC",
			year: yrMatch ? yrMatch[1] : "2026"
		};
	}
	const yearsSet = /* @__PURE__ */ new Set();
	for (const h of highlightsData) yearsSet.add(parseHighlightDate(h.date).year);
	const availableYears = Array.from(yearsSet).sort((a, b) => Number(b) - Number(a));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"currentPage": "highlights",
		"disablePreloader": true,
		"pageTitle": "Institutional Highlights, Circulars & Concluded Events | VEL Pharmacy College",
		"pageDescription": "Official repository of PCI statutory approvals, university circulars, research laboratory suites, and proceedings of concluded symposiums at VEL Pharmacy College.",
		"canonicalUrl": "https://velpharmacycollege.com/highlights",
		"customSchema": customSchema,
		"data-astro-cid-pq6zzsau": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-banner" aria-label="Page Title Banner" data-astro-cid-pq6zzsau><div class="container-wide" data-astro-cid-pq6zzsau><div class="page-banner-box" data-astro-cid-pq6zzsau><div class="page-banner-content motion-from-left" data-astro-cid-pq6zzsau><nav class="breadcrumb" aria-label="Breadcrumbs" data-astro-cid-pq6zzsau><a href="/" data-astro-cid-pq6zzsau>Home</a><span class="breadcrumb-separator" data-astro-cid-pq6zzsau>/</span><span class="breadcrumb-current" aria-current="page" data-astro-cid-pq6zzsau>Highlights &amp; Circulars</span></nav><h1 class="page-title" data-astro-cid-pq6zzsau>${hlBanner.title || "Institutional Highlights & Official Circulars"}</h1><p class="page-subtitle" data-astro-cid-pq6zzsau>${hlBanner.subtitle || "Statutory PCI approvals, official academic circulars, advanced research laboratory suites, and proceedings of concluded healthcare symposiums at VEL Pharmacy College."}</p></div><div class="page-banner-media motion-from-right" data-astro-cid-pq6zzsau><div class="page-banner-img-frame" data-astro-cid-pq6zzsau><img${addAttribute(assetUrl(hlBanner.image || "assets/images/campus-front.jpg"), "src")} alt="VEL Pharmacy College Highlights &amp; Circulars" class="page-banner-img" loading="eager" width="480" height="250" data-astro-cid-pq6zzsau></div></div></div></div></section><section class="section hl-page-wrap" style="padding-bottom: 5.5rem;" data-astro-cid-pq6zzsau><div class="container" data-astro-cid-pq6zzsau><div class="hl-controls-wrap" data-astro-cid-pq6zzsau><div class="hl-top-controls" data-astro-cid-pq6zzsau><div class="hl-control-group hl-control-search" data-astro-cid-pq6zzsau><label for="hlSearchInput" class="hl-control-label" data-astro-cid-pq6zzsau>Search</label><input type="search" id="hlSearchInput" class="hl-input" placeholder="Search highlights, circulars &amp; events..." data-astro-cid-pq6zzsau></div><div class="hl-control-group hl-control-year" data-astro-cid-pq6zzsau><label for="hlYearSelect" class="hl-control-label" data-astro-cid-pq6zzsau>Year</label><select id="hlYearSelect" class="hl-select" data-astro-cid-pq6zzsau><option value="all" data-astro-cid-pq6zzsau>All years</option>${availableYears.map((yr) => renderTemplate`<option${addAttribute(yr, "value")} data-astro-cid-pq6zzsau>${yr}</option>`)}</select></div></div><div class="hl-filter-bar" role="tablist" aria-label="Filter Highlights" data-astro-cid-pq6zzsau><button type="button"${addAttribute(`hl-filter-chip ${activeFilter === "all" ? "active" : ""}`, "class")} data-filter="all" data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>All</span><span class="hl-filter-count" data-astro-cid-pq6zzsau>${counts.all}</span></button><button type="button"${addAttribute(`hl-filter-chip ${activeFilter === "concluded" ? "active" : ""}`, "class")} data-filter="concluded" data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>Concluded Events</span><span class="hl-filter-count" data-astro-cid-pq6zzsau>${counts.concluded}</span></button><button type="button"${addAttribute(`hl-filter-chip ${activeFilter === "pci" ? "active" : ""}`, "class")} data-filter="pci" data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>PCI &amp; Statutory</span><span class="hl-filter-count" data-astro-cid-pq6zzsau>${counts.pci}</span></button><button type="button"${addAttribute(`hl-filter-chip ${activeFilter === "curriculum" ? "active" : ""}`, "class")} data-filter="curriculum" data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>Curriculum &amp; AI</span><span class="hl-filter-count" data-astro-cid-pq6zzsau>${counts.curriculum}</span></button><button type="button"${addAttribute(`hl-filter-chip ${activeFilter === "infrastructure" ? "active" : ""}`, "class")} data-filter="infrastructure" data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>Research Labs &amp; Hospital</span><span class="hl-filter-count" data-astro-cid-pq6zzsau>${counts.infrastructure}</span></button></div><div class="hl-showing-count" id="hlShowingCount" data-astro-cid-pq6zzsau>Showing 1–${highlightsData.length} of ${highlightsData.length} highlights</div></div><div class="hl-grid" id="highlightsGrid" data-astro-cid-pq6zzsau>${highlightsData.map((hl, hlIdx) => {
		const isHidden = activeFilter !== "all" && (hl.category || "") !== activeFilter;
		const noticeImg = assetUrl(hl.notice_image || "assets/images/campus-front.jpg");
		const dParts = parseHighlightDate(hl.date);
		const cmsGallery = Array.isArray(hl.gallery_images) ? hl.gallery_images.map((g) => assetUrl(g)) : [];
		const fallbackRelated = [
			assetUrl("assets/images/campus-main-entrance.jpg"),
			assetUrl("assets/images/pharmacy-lab-main.jpg"),
			assetUrl("assets/images/hospital-facility.jpg"),
			assetUrl("assets/images/seminar-hall.jpg")
		].filter((u) => u !== noticeImg);
		const relatedGallery = Array.from(/* @__PURE__ */ new Set([noticeImg, ...cmsGallery.length > 0 ? cmsGallery : fallbackRelated.slice(0, 3)]));
		const galleryJson = JSON.stringify(relatedGallery);
		return renderTemplate`<article class="hl-card"${addAttribute(hl.category || "all", "data-category")}${addAttribute(dParts.year, "data-year")}${addAttribute(`${hl.title || ""} ${hl.category_name || ""} ${hl.circular_no || ""} ${hl.summary || ""}`.toLowerCase(), "data-search")}${addAttribute(hl.slug || hl.id || `hl-${hlIdx}`, "id")}${addAttribute(isHidden ? "display: none;" : "", "style")} data-astro-cid-pq6zzsau><div class="hl-card-media btn-open-notice"${addAttribute(hl.title || "", "data-title")}${addAttribute(noticeImg, "data-img")}${addAttribute(hl.circular_no || "", "data-ref")}${addAttribute(galleryJson, "data-gallery")} title="Click to preview notice image" data-astro-cid-pq6zzsau><img${addAttribute(noticeImg, "src")}${addAttribute(hl.title || "", "alt")} class="hl-card-img" loading="lazy" data-astro-cid-pq6zzsau><div class="hl-date-badge-float" data-astro-cid-pq6zzsau><span class="hl-date-day" data-astro-cid-pq6zzsau>${dParts.day}</span><span class="hl-date-mon" data-astro-cid-pq6zzsau>${dParts.month}</span></div></div><div class="hl-card-body" data-astro-cid-pq6zzsau><div class="hl-category-tag" data-astro-cid-pq6zzsau>${hl.category_name || hl.category || "Notice"}</div><h2 class="hl-title"${addAttribute(hl.title || "", "title")} data-astro-cid-pq6zzsau>${hl.title || ""}</h2><p class="hl-meta-line" data-astro-cid-pq6zzsau>${[hl.date, hl.circular_no].filter(Boolean).join(" • ")}</p><div class="hl-card-footer" data-astro-cid-pq6zzsau><button type="button" class="hl-view-link btn-open-notice"${addAttribute(hl.title || "", "data-title")}${addAttribute(noticeImg, "data-img")}${addAttribute(hl.circular_no || "", "data-ref")}${addAttribute(galleryJson, "data-gallery")} data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>View Details &rarr;</span></button><a${addAttribute(linkHref(hl.primary_btn_link, "/enquiry"), "href")} class="hl-view-link" style="font-size: 0.82rem; opacity: 0.85;" data-astro-cid-pq6zzsau><span data-astro-cid-pq6zzsau>${hl.primary_btn_text || "Explore"}</span></a></div></div></article>`;
	})}</div></div></section><div class="notice-lightbox-overlay" id="noticeModal" role="dialog" aria-modal="true" aria-labelledby="noticeModalTitle" data-astro-cid-pq6zzsau><div class="notice-lightbox-dialog" data-astro-cid-pq6zzsau><div class="notice-lightbox-header" data-astro-cid-pq6zzsau><h3 class="notice-lightbox-title" id="noticeModalTitle" data-astro-cid-pq6zzsau>Official Notice / Circular Preview</h3><button type="button" class="notice-lightbox-close" id="noticeModalCloseBtn" aria-label="Close modal" data-astro-cid-pq6zzsau><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" data-astro-cid-pq6zzsau><line x1="18" y1="6" x2="6" y2="18" data-astro-cid-pq6zzsau></line><line x1="6" y1="6" x2="18" y2="18" data-astro-cid-pq6zzsau></line></svg></button></div><div class="notice-lightbox-body" data-astro-cid-pq6zzsau><img src="" alt="Notice Document" id="noticeModalImg" data-astro-cid-pq6zzsau><div class="notice-related-wrap" id="noticeModalRelatedWrap" data-astro-cid-pq6zzsau><span class="notice-related-label" data-astro-cid-pq6zzsau>Related Images</span><div class="notice-related-grid" id="noticeModalGallery" data-astro-cid-pq6zzsau></div></div></div><div class="notice-lightbox-footer" data-astro-cid-pq6zzsau><span id="noticeModalRef" style="font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.85rem; color: var(--color-primary-dark); font-weight: 700;" data-astro-cid-pq6zzsau></span><div style="display: flex; gap: 0.5rem;" data-astro-cid-pq6zzsau><a href="" id="noticeModalDownload" download class="btn btn-primary" style="padding: 0.45rem 1rem; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.4rem;" data-astro-cid-pq6zzsau><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-pq6zzsau><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" data-astro-cid-pq6zzsau></path><polyline points="7 10 12 15 17 10" data-astro-cid-pq6zzsau></polyline><line x1="12" y1="15" x2="12" y2="3" data-astro-cid-pq6zzsau></line></svg><span data-astro-cid-pq6zzsau>Download Notice</span></a></div></div></div></div><script>
    (function () {
      function initHighlightsPage() {
        const filterButtons = document.querySelectorAll('.hl-filter-chip');
        const cards = document.querySelectorAll('.hl-card');
        const searchInput = document.getElementById('hlSearchInput');
        const yearSelect = document.getElementById('hlYearSelect');
        const showingCount = document.getElementById('hlShowingCount');
        const modal = document.getElementById('noticeModal');
        const modalTitle = document.getElementById('noticeModalTitle');
        const modalImg = document.getElementById('noticeModalImg');
        const modalRef = document.getElementById('noticeModalRef');
        const modalDownload = document.getElementById('noticeModalDownload');
        const modalCloseBtn = document.getElementById('noticeModalCloseBtn');

        let currentFilter = 'all';
        const urlParams = new URLSearchParams(window.location.search);
        const initialFilter = urlParams.get('filter');
        if (initialFilter) {
          const targetChip = document.querySelector('.hl-filter-chip[data-filter="' + initialFilter + '"]');
          if (targetChip) {
            currentFilter = initialFilter;
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            targetChip.classList.add('active');
          }
        }

        if (window.location.hash && window.location.hash.length > 1) {
          const rawId = decodeURIComponent(window.location.hash.slice(1));
          const hashTarget = document.getElementById(rawId);
          if (hashTarget) {
            setTimeout(function () {
              hashTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
              hashTarget.classList.add('hl-card-focused');
            }, 250);
          }
        }

        function applyAllFilters() {
          const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
          const yr = yearSelect ? yearSelect.value : 'all';
          let visible = 0;
          cards.forEach(function (card) {
            const cat = card.getAttribute('data-category') || '';
            const cardYr = card.getAttribute('data-year') || '';
            const txt = card.getAttribute('data-search') || '';
            const matchCat = currentFilter === 'all' || cat === currentFilter;
            const matchYr = yr === 'all' || cardYr === yr;
            const matchSearch = !q || txt.indexOf(q) !== -1;
            const show = matchCat && matchYr && matchSearch;
            card.style.display = show ? 'flex' : 'none';
            if (show) visible++;
          });
          if (showingCount) {
            showingCount.textContent = visible > 0
              ? 'Showing 1\\u2013' + visible + ' of ' + cards.length + ' highlights'
              : 'No highlights match your filter';
          }
        }

        filterButtons.forEach(function (btn) {
          btn.addEventListener('click', function () {
            currentFilter = this.getAttribute('data-filter') || 'all';
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');
            applyAllFilters();
          });
        });

        if (searchInput) searchInput.addEventListener('input', applyAllFilters);
        if (yearSelect) yearSelect.addEventListener('change', applyAllFilters);
        applyAllFilters();

        function openNoticeFromTrigger(trigger) {
          if (!trigger || !modal || !modalImg || !modalTitle) return;
          const title = trigger.getAttribute('data-title') || '';
          const img = trigger.getAttribute('data-img') || '';
          const ref = trigger.getAttribute('data-ref') || '';
          let gallery = [];
          try {
            gallery = JSON.parse(trigger.getAttribute('data-gallery') || '[]');
          } catch (err) {}
          if (!Array.isArray(gallery) || gallery.length === 0) gallery = [img];

          modalTitle.textContent = title;
          modalImg.src = img;
          modalImg.alt = title;
          if (modalRef) modalRef.textContent = ref;
          if (modalDownload) modalDownload.href = img;

          const galleryEl = document.getElementById('noticeModalGallery');
          if (galleryEl) {
            galleryEl.innerHTML = '';
            gallery.forEach(function (src, idx) {
              const thumbBtn = document.createElement('button');
              thumbBtn.type = 'button';
              thumbBtn.className = 'notice-related-thumb' + (src === img ? ' is-active' : '');
              thumbBtn.setAttribute('aria-label', 'View related image ' + (idx + 1));
              const tImg = document.createElement('img');
              tImg.src = src;
              tImg.alt = title + ' - image ' + (idx + 1);
              thumbBtn.appendChild(tImg);
              thumbBtn.addEventListener('click', function () {
                modalImg.src = src;
                if (modalDownload) modalDownload.href = src;
                galleryEl.querySelectorAll('.notice-related-thumb').forEach(function (el) {
                  el.classList.remove('is-active');
                });
                thumbBtn.classList.add('is-active');
              });
              galleryEl.appendChild(thumbBtn);
            });
          }

          modal.classList.add('open');
          document.body.style.overflow = 'hidden';
        }

        document.addEventListener('click', function (e) {
          const target = e.target;
          if (!(target instanceof Element)) return;
          const btn = target.closest('.btn-open-notice');
          if (btn) {
            e.preventDefault();
            openNoticeFromTrigger(btn);
            return;
          }
          const card = target.closest('.hl-card');
          if (card && !target.closest('a')) {
            const cardTrigger = card.querySelector('.btn-open-notice');
            if (cardTrigger) {
              e.preventDefault();
              openNoticeFromTrigger(cardTrigger);
            }
          }
        });

        function closeModal() {
          if (!modal) return;
          modal.classList.remove('open');
          document.body.style.overflow = '';
        }
        if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
        if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
        });
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHighlightsPage);
      } else {
        initHighlightsPage();
      }
    })();
  <\/script>` })}`;
}, "/src/pages/highlights.astro", void 0);
var $$file = "D:/VEL Pharamacy College/vpc-upd/frontend/src/pages/highlights.astro";
var $$url = "/highlights";
// \0virtual:astro:page:src/pages/highlights@_@astro
var page = () => highlights_exports;
export { page };
