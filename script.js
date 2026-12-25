/**
 * PHAMNGOCQUYNH.COM — Bất Động Sản Lâm Hà & Vùng Ven Đà Lạt
 * JavaScript thuần (Vanilla JS):
 * - Tự động hiển thị sản phẩm từ data/properties.js + lọc tìm kiếm + nút Xem thêm
 * - Thư viện ảnh nhiều hình trong cửa sổ Xem chi tiết sản phẩm
 * - Tự động hiển thị chuyên mục Tin tức từ data/news.js + lọc chuyên mục + cửa sổ đọc bài
 * - Kết nối trực tiếp Hotline 0901.599.529 và Zalo 0901599529
 */

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js-ready");

  const PROPERTIES = Array.isArray(window.PNQ_PROPERTIES) ? window.PNQ_PROPERTIES : [];
  const NEWS_ITEMS = Array.isArray(window.PNQ_NEWS) ? window.PNQ_NEWS : [];

  const PROPERTIES_PAGE_SIZE = 6;
  const NEWS_PAGE_SIZE = 3;

  const PHONE_DISPLAY = "0901.599.529";
  const PHONE_RAW = "0901599529";
  const ZALO_URL = "https://zalo.me/0901599529";

  /* ========================================================================
     Tiện ích chung
     ======================================================================== */
  const normalizeText = (str) =>
    String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .trim();

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(successMsg);
      return true;
    } catch (_err) {
      showToast(`Hotline & Zalo: ${PHONE_DISPLAY}`);
      return false;
    }
  }

  /* ========================================================================
     1. Header đổi nền khi cuộn, nút nổi & đánh dấu mục menu đang xem
     ======================================================================== */
  const header = document.getElementById("site-header");
  const floatingActions = document.getElementById("floating-actions");
  const backToTopBtn = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const setActiveNavById = (id) => {
    const updateLinks = (links) => {
      links.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", isMatch);
      });
    };
    updateLinks(navLinks);
    updateLinks(mobileNavLinks);
  };

  const handleScrollUI = () => {
    const scrolled = window.scrollY > 40;
    if (header) header.classList.toggle("is-scrolled", scrolled);
    if (floatingActions) floatingActions.classList.toggle("is-visible", window.scrollY > 360);
    if (window.scrollY < 160) setActiveNavById("trang-chu");
  };

  handleScrollUI();
  window.addEventListener("scroll", handleScrollUI, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveNavById("trang-chu");
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          if (id) setActiveNavById(id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ========================================================================
     2. Menu trượt trên điện thoại (Mobile Drawer)
     ======================================================================== */
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileBackdrop = document.getElementById("mobile-backdrop");
  const drawerClose = document.getElementById("drawer-close");

  const openDrawer = () => {
    if (!mobileDrawer || !mobileBackdrop || !navToggle) return;
    mobileDrawer.classList.add("is-open");
    mobileBackdrop.classList.add("is-open");
    document.body.classList.add("drawer-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileBackdrop.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !mobileBackdrop || !navToggle) return;
    mobileDrawer.classList.remove("is-open");
    mobileBackdrop.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileBackdrop.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle) navToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", closeDrawer);
  mobileNavLinks.forEach((link) => link.addEventListener("click", closeDrawer));

  /* ========================================================================
     3. Danh mục Sản phẩm Bất động sản (Từ data/properties.js) + Lọc + Xem thêm
     ======================================================================== */
  const searchForm = document.getElementById("search-form");
  const keywordInput = document.getElementById("search-keyword");
  const locationSelect = document.getElementById("search-location");
  const typeSelect = document.getElementById("search-type");
  const purposeSelect = document.getElementById("search-purpose");
  const resetBtn = document.getElementById("search-reset");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const filterChips = document.querySelectorAll("#property-filter-chips .filter-chip");
  const propertyGrid = document.getElementById("property-grid");
  const resultsSummary = document.getElementById("results-summary");
  const emptyState = document.getElementById("empty-state");
  const sampleNotice = document.getElementById("sample-notice");
  const propLoadMoreWrap = document.getElementById("property-load-more-wrap");
  const propLoadMoreBtn = document.getElementById("property-load-more-btn");

  let activeGroup = "all";
  let visiblePropLimit = PROPERTIES_PAGE_SIZE;

  // Tự động nạp các tùy chọn Khu vực, Loại hình, Mục đích từ dữ liệu thực tế
  const populateSelectOptions = (selectEl, values, defaultLabel) => {
    if (!selectEl) return;
    const uniqueValues = Array.from(new Set(values.filter(Boolean)));
    selectEl.innerHTML = `<option value="all">${escapeHtml(defaultLabel)}</option>`;
    uniqueValues.forEach((val) => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = val;
      selectEl.appendChild(opt);
    });
  };

  const defaultAreas = [
    "Nam Ban Lâm Hà",
    "Nam Hà Lâm Hà",
    "Đinh Văn Lâm Hà",
    "Phú Sơn Lâm Hà",
    "Tân Hà Lâm Hà",
    "Phúc Thọ Lâm Hà"
  ];

  populateSelectOptions(
    locationSelect,
    [...defaultAreas, ...PROPERTIES.map((p) => p.location)],
    "Tất cả khu vực"
  );
  populateSelectOptions(
    typeSelect,
    PROPERTIES.map((p) => p.type),
    "Tất cả loại hình"
  );
  populateSelectOptions(
    purposeSelect,
    PROPERTIES.map((p) => p.purpose),
    "Tất cả mục đích"
  );

  // Đồng bộ thêm các khu vực mới vào dropdown của form Liên hệ (nếu anh thêm xã mới)
  const contactAreaSelect = document.getElementById("contact-area");
  if (contactAreaSelect) {
    const existingAreas = new Set(Array.from(contactAreaSelect.options).map((o) => o.value));
    PROPERTIES.forEach((p) => {
      if (p.location && !existingAreas.has(p.location)) {
        const opt = document.createElement("option");
        opt.value = p.location;
        opt.textContent = p.location;
        contactAreaSelect.appendChild(opt);
        existingAreas.add(p.location);
      }
    });
  }

  // Hiện thông báo minh bạch nếu còn thẻ mẫu (tự động ẩn khi toàn bộ là hàng thật)
  const hasAnySample = PROPERTIES.some((item) => item.isSample === true);
  if (sampleNotice) {
    sampleNotice.hidden = !hasAnySample;
  }

  // Cập nhật số lượng trên nút "Tất cả"
  const allChip = document.querySelector('#property-filter-chips .filter-chip[data-group="all"]');
  if (allChip) {
    allChip.textContent = `Tất cả (${PROPERTIES.length})`;
  }

  const getFilteredProperties = () => {
    const keyword = normalizeText(keywordInput ? keywordInput.value : "");
    const selectedLocation = locationSelect ? locationSelect.value : "all";
    const selectedType = typeSelect ? typeSelect.value : "all";
    const selectedPurpose = purposeSelect ? purposeSelect.value : "all";

    return PROPERTIES.filter((item) => {
      const searchable = normalizeText(
        [
          item.code,
          item.title,
          item.location,
          item.type,
          item.purpose,
          item.area,
          item.legal,
          item.price,
          item.summary,
          item.description
        ].join(" ")
      );

      const matchKeyword = !keyword || searchable.includes(keyword);
      const matchLocation = selectedLocation === "all" || item.location === selectedLocation;
      const matchType = selectedType === "all" || item.type === selectedType;
      const matchPurpose = selectedPurpose === "all" || item.purpose === selectedPurpose;
      const matchGroup = activeGroup === "all" || item.group === activeGroup;

      return matchKeyword && matchLocation && matchType && matchPurpose && matchGroup;
    });
  };

  const createPropertyCardHTML = (item) => {
    const coverImage =
      Array.isArray(item.images) && item.images.length > 0
        ? item.images[0]
        : "assets/images/prop-1.jpg";
    const photoCount = Array.isArray(item.images) ? item.images.length : 1;

    const statusBadge = item.isSample
      ? `<span class="badge-demo">Mẫu tham khảo</span>`
      : item.status
        ? `<span class="badge-live">${escapeHtml(item.status)}</span>`
        : `<span class="badge-live">Đang mở tư vấn</span>`;

    const photoCountBadge =
      photoCount > 1
        ? `<span class="card-photo-count" title="${photoCount} hình ảnh">${photoCount} ảnh</span>`
        : "";

    return `
      <article class="property-card" data-id="${escapeHtml(item.id)}">
        <div class="card-media">
          <img
            src="${escapeHtml(coverImage)}"
            alt="${escapeHtml(item.title)}"
            class="card-img"
            loading="lazy"
          />
          <div class="card-media-overlay" aria-hidden="true"></div>
          <div class="card-badges">
            ${statusBadge}
            <span class="badge-category">${escapeHtml(item.type)}</span>
          </div>
          <span class="card-code">Mã: ${escapeHtml(item.code)}</span>
          ${photoCountBadge}
        </div>
        <div class="card-body">
          <p class="card-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>${escapeHtml(item.location)}</span>
          </p>
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          <p class="card-desc">${escapeHtml(item.summary)}</p>
          <div class="card-specs">
            <div class="spec-item">
              <span class="spec-label">Diện tích</span>
              <span class="spec-value">${escapeHtml(item.area || "Liên hệ")}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Pháp lý</span>
              <span class="spec-value">${escapeHtml(item.legal || "Xác minh trực tiếp")}</span>
            </div>
          </div>
          <div class="card-footer">
            <div>
              <span class="card-price-label">Mức giá</span>
              <span class="card-price-value">${escapeHtml(item.price || "Liên hệ")}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn-card-detail" data-open-property="${escapeHtml(item.id)}">Xem chi tiết</button>
              <a href="tel:${PHONE_RAW}" class="btn-card-call" aria-label="Gọi tư vấn mã ${escapeHtml(item.code)} qua số ${PHONE_DISPLAY}" title="Gọi ${PHONE_DISPLAY}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  };

  const renderProperties = () => {
    if (!propertyGrid) return;
    const matched = getFilteredProperties();
    const visibleItems = matched.slice(0, visiblePropLimit);

    propertyGrid.innerHTML = visibleItems.map(createPropertyCardHTML).join("");

    if (resultsSummary) {
      resultsSummary.innerHTML =
        matched.length === 0
          ? `Không tìm thấy sản phẩm phù hợp (tổng <strong>${PROPERTIES.length}</strong> sản phẩm)`
          : `Đang hiển thị <strong>${visibleItems.length} / ${matched.length}</strong> bất động sản phù hợp`;
    }

    if (emptyState) {
      emptyState.classList.toggle("is-visible", matched.length === 0);
    }

    const remaining = matched.length - visibleItems.length;
    if (propLoadMoreWrap && propLoadMoreBtn) {
      if (remaining > 0) {
        propLoadMoreWrap.hidden = false;
        propLoadMoreBtn.innerHTML = `<span>Xem thêm sản phẩm (còn ${remaining} sản phẩm)</span>`;
      } else {
        propLoadMoreWrap.hidden = true;
      }
    }
  };

  const resetPropertyFilters = (showNotice = true) => {
    if (keywordInput) keywordInput.value = "";
    if (locationSelect) locationSelect.value = "all";
    if (typeSelect) typeSelect.value = "all";
    if (purposeSelect) purposeSelect.value = "all";
    activeGroup = "all";
    visiblePropLimit = PROPERTIES_PAGE_SIZE;
    filterChips.forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.group === "all");
    });
    renderProperties();
    if (showNotice) showToast("Đã đặt lại bộ lọc sản phẩm.");
  };

  const onFilterChanged = () => {
    visiblePropLimit = PROPERTIES_PAGE_SIZE;
    renderProperties();
  };

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      onFilterChanged();
      const productsSection = document.getElementById("san-pham");
      if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (keywordInput) keywordInput.addEventListener("input", onFilterChanged);
  if (locationSelect) locationSelect.addEventListener("change", onFilterChanged);
  if (typeSelect) typeSelect.addEventListener("change", onFilterChanged);
  if (purposeSelect) purposeSelect.addEventListener("change", onFilterChanged);
  if (resetBtn) resetBtn.addEventListener("click", () => resetPropertyFilters(true));
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", () => resetPropertyFilters(true));

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeGroup = chip.dataset.group || "all";
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      onFilterChanged();
    });
  });

  if (propLoadMoreBtn) {
    propLoadMoreBtn.addEventListener("click", () => {
      visiblePropLimit += PROPERTIES_PAGE_SIZE;
      renderProperties();
    });
  }

  renderProperties();

  /* ========================================================================
     4. Cửa sổ Xem chi tiết Bất động sản + Thư viện ảnh nhiều hình
     ======================================================================== */
  const propModal = document.getElementById("property-modal");
  const propModalCloseBtn = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalThumbs = document.getElementById("modal-thumbs");
  const galleryPrevBtn = document.getElementById("gallery-prev");
  const galleryNextBtn = document.getElementById("gallery-next");
  const galleryCounter = document.getElementById("gallery-counter");
  const modalBadges = document.getElementById("modal-badges");
  const modalTitle = document.getElementById("modal-title");
  const modalLocation = document.getElementById("modal-location");
  const modalSampleNote = document.getElementById("modal-sample-note");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecCode = document.getElementById("modal-spec-code");
  const modalSpecLocation = document.getElementById("modal-spec-location");
  const modalSpecType = document.getElementById("modal-spec-type");
  const modalSpecArea = document.getElementById("modal-spec-area");
  const modalSpecLegal = document.getElementById("modal-spec-legal");
  const modalSpecPrice = document.getElementById("modal-spec-price");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");

  let activeProperty = null;
  let activeGalleryImages = [];
  let activeGalleryIndex = 0;
  let lastFocusedTrigger = null;

  const updateGalleryView = () => {
    if (!modalImage || activeGalleryImages.length === 0) return;
    const currentSrc = activeGalleryImages[activeGalleryIndex];
    modalImage.src = currentSrc;
    modalImage.alt = activeProperty
      ? `${activeProperty.title} — Hình ${activeGalleryIndex + 1}`
      : "";

    const hasMultiple = activeGalleryImages.length > 1;
    if (galleryPrevBtn) galleryPrevBtn.hidden = !hasMultiple;
    if (galleryNextBtn) galleryNextBtn.hidden = !hasMultiple;
    if (galleryCounter) {
      galleryCounter.hidden = !hasMultiple;
      galleryCounter.textContent = `${activeGalleryIndex + 1} / ${activeGalleryImages.length}`;
    }

    if (modalThumbs) {
      const thumbBtns = modalThumbs.querySelectorAll(".modal-thumb-btn");
      thumbBtns.forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === activeGalleryIndex);
      });
    }
  };

  const openPropertyModal = (propertyId, triggerEl) => {
    const item = PROPERTIES.find((p) => p.id === propertyId);
    if (!item || !propModal) return;

    activeProperty = item;
    lastFocusedTrigger = triggerEl || null;
    activeGalleryImages =
      Array.isArray(item.images) && item.images.length > 0
        ? item.images
        : ["assets/images/prop-1.jpg"];
    activeGalleryIndex = 0;

    if (modalThumbs) {
      if (activeGalleryImages.length > 1) {
        modalThumbs.hidden = false;
        modalThumbs.innerHTML = activeGalleryImages
          .map(
            (src, index) => `
              <button type="button" class="modal-thumb-btn ${index === 0 ? "is-active" : ""}" data-thumb-index="${index}" aria-label="Xem ảnh ${index + 1}">
                <img src="${escapeHtml(src)}" alt="Ảnh thu nhỏ ${index + 1}" />
              </button>
            `
          )
          .join("");
      } else {
        modalThumbs.hidden = true;
        modalThumbs.innerHTML = "";
      }
    }

    updateGalleryView();

    if (modalBadges) {
      const badge1 = item.isSample
        ? `<span class="badge-demo">Mẫu tham khảo</span>`
        : `<span class="badge-live">${escapeHtml(item.status || "Đang mở tư vấn")}</span>`;
      modalBadges.innerHTML = `
        ${badge1}
        <span class="badge-category">${escapeHtml(item.type)}</span>
        <span class="badge-category">Mã: ${escapeHtml(item.code)}</span>
      `;
    }

    if (modalTitle) modalTitle.textContent = item.title;
    if (modalLocation) modalLocation.textContent = item.location;
    if (modalSampleNote) modalSampleNote.hidden = !item.isSample;
    if (modalDesc) modalDesc.textContent = item.description || item.summary || "";
    if (modalSpecCode) modalSpecCode.textContent = item.code || "—";
    if (modalSpecLocation) modalSpecLocation.textContent = item.location || "—";
    if (modalSpecType) modalSpecType.textContent = item.type || "—";
    if (modalSpecArea) modalSpecArea.textContent = item.area || "Liên hệ";
    if (modalSpecLegal) modalSpecLegal.textContent = item.legal || "Xác minh trực tiếp";
    if (modalSpecPrice) modalSpecPrice.textContent = item.price || "Liên hệ";

    if (modalHighlights) {
      modalHighlights.innerHTML = "";
      const list = Array.isArray(item.highlights) ? item.highlights : [];
      list.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        modalHighlights.appendChild(li);
      });
    }

    if (modalInquireBtn) {
      modalInquireBtn.textContent = `Gửi yêu cầu mã ${item.code}`;
    }

    propModal.classList.add("is-open");
    propModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (propModalCloseBtn) propModalCloseBtn.focus();
  };

  const closePropertyModal = () => {
    if (!propModal || !propModal.classList.contains("is-open")) return;
    propModal.classList.remove("is-open");
    propModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  };

  if (propertyGrid) {
    propertyGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-open-property]");
      if (!btn) return;
      openPropertyModal(btn.dataset.openProperty, btn);
    });
  }

  if (modalThumbs) {
    modalThumbs.addEventListener("click", (event) => {
      const thumbBtn = event.target.closest("[data-thumb-index]");
      if (!thumbBtn) return;
      activeGalleryIndex = Number(thumbBtn.dataset.thumbIndex) || 0;
      updateGalleryView();
    });
  }

  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener("click", () => {
      if (activeGalleryImages.length <= 1) return;
      activeGalleryIndex =
        (activeGalleryIndex - 1 + activeGalleryImages.length) % activeGalleryImages.length;
      updateGalleryView();
    });
  }

  if (galleryNextBtn) {
    galleryNextBtn.addEventListener("click", () => {
      if (activeGalleryImages.length <= 1) return;
      activeGalleryIndex = (activeGalleryIndex + 1) % activeGalleryImages.length;
      updateGalleryView();
    });
  }

  if (propModalCloseBtn) propModalCloseBtn.addEventListener("click", closePropertyModal);
  if (propModal) {
    propModal.addEventListener("click", (event) => {
      if (event.target === propModal) closePropertyModal();
    });
  }

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener("click", () => {
      const selected = activeProperty;
      closePropertyModal();

      const contactSection = document.getElementById("lien-he");
      const areaField = document.getElementById("contact-area");
      const messageField = document.getElementById("contact-message");

      if (selected && areaField) {
        const optionExists = Array.from(areaField.options).some(
          (opt) => opt.value === selected.location
        );
        if (optionExists) areaField.value = selected.location;
      }

      if (selected && messageField) {
        messageField.value = `Tôi cần tư vấn chi tiết về bất động sản mã ${selected.code} — "${selected.title}" tại ${selected.location}.`;
      }

      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
      const nameField = document.getElementById("contact-name");
      if (nameField) setTimeout(() => nameField.focus(), 450);
    });
  }

  /* ========================================================================
     5. Chuyên mục Tin tức Bất động sản (Từ data/news.js) + Cửa sổ đọc bài
     ======================================================================== */
  const newsGrid = document.getElementById("news-grid");
  const newsFilterChips = document.querySelectorAll("#news-filter-chips .filter-chip");
  const newsLoadMoreWrap = document.getElementById("news-load-more-wrap");
  const newsLoadMoreBtn = document.getElementById("news-load-more-btn");

  const newsModal = document.getElementById("news-modal");
  const newsModalCloseBtn = document.getElementById("news-modal-close");
  const newsModalImage = document.getElementById("news-modal-image");
  const newsModalMeta = document.getElementById("news-modal-meta");
  const newsModalTitle = document.getElementById("news-modal-title");
  const newsModalContent = document.getElementById("news-modal-content");

  let activeNewsCat = "all";
  let visibleNewsLimit = NEWS_PAGE_SIZE;
  let lastNewsTrigger = null;

  const getFilteredNews = () => {
    if (activeNewsCat === "all") return NEWS_ITEMS;
    return NEWS_ITEMS.filter((item) => item.category === activeNewsCat);
  };

  const renderNews = () => {
    if (!newsGrid) return;
    const matched = getFilteredNews();
    const visible = matched.slice(0, visibleNewsLimit);

    if (visible.length === 0) {
      newsGrid.innerHTML = `<p class="news-empty">Hiện chưa có bài viết nào trong chuyên mục này.</p>`;
    } else {
      newsGrid.innerHTML = visible
        .map(
          (article) => `
            <article class="news-card">
              <div class="news-media">
                <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" loading="lazy" />
                <span class="news-category-badge">${escapeHtml(article.category)}</span>
              </div>
              <div class="news-body">
                <div class="news-meta">
                  <span>${escapeHtml(article.date)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(article.readTime || "3 phút đọc")}</span>
                </div>
                <h3 class="news-title">${escapeHtml(article.title)}</h3>
                <p class="news-summary">${escapeHtml(article.summary)}</p>
                <div class="news-footer">
                  <button type="button" class="btn-read-more" data-open-news="${escapeHtml(article.id)}">
                    <span>Đọc chi tiết</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          `
        )
        .join("");
    }

    const remaining = matched.length - visible.length;
    if (newsLoadMoreWrap && newsLoadMoreBtn) {
      if (remaining > 0) {
        newsLoadMoreWrap.hidden = false;
        newsLoadMoreBtn.innerHTML = `<span>Xem thêm bài viết (còn ${remaining} bài)</span>`;
      } else {
        newsLoadMoreWrap.hidden = true;
      }
    }
  };

  const openNewsModal = (newsId, triggerEl) => {
    const article = NEWS_ITEMS.find((n) => n.id === newsId);
    if (!article || !newsModal) return;

    lastNewsTrigger = triggerEl || null;
    if (newsModalImage) {
      newsModalImage.src = article.image;
      newsModalImage.alt = article.title;
    }
    if (newsModalMeta) {
      newsModalMeta.innerHTML = `
        <span class="badge-category">${escapeHtml(article.category)}</span>
        <span>Ngày đăng: ${escapeHtml(article.date)}</span>
        <span aria-hidden="true">·</span>
        <span>${escapeHtml(article.readTime || "3 phút đọc")}</span>
        <span aria-hidden="true">·</span>
        <span>${escapeHtml(article.author || "PHAMNGOCQUYNH.COM")}</span>
      `;
    }
    if (newsModalTitle) newsModalTitle.textContent = article.title;
    if (newsModalContent) {
      newsModalContent.innerHTML = "";
      const paragraphs = Array.isArray(article.content)
        ? article.content
        : [article.summary || ""];
      paragraphs.forEach((para) => {
        const p = document.createElement("p");
        p.textContent = para;
        newsModalContent.appendChild(p);
      });
    }

    newsModal.classList.add("is-open");
    newsModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (newsModalCloseBtn) newsModalCloseBtn.focus();
  };

  const closeNewsModal = () => {
    if (!newsModal || !newsModal.classList.contains("is-open")) return;
    newsModal.classList.remove("is-open");
    newsModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastNewsTrigger && typeof lastNewsTrigger.focus === "function") {
      lastNewsTrigger.focus();
    }
  };

  newsFilterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeNewsCat = chip.dataset.newsCat || "all";
      visibleNewsLimit = NEWS_PAGE_SIZE;
      newsFilterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      renderNews();
    });
  });

  if (newsLoadMoreBtn) {
    newsLoadMoreBtn.addEventListener("click", () => {
      visibleNewsLimit += NEWS_PAGE_SIZE;
      renderNews();
    });
  }

  if (newsGrid) {
    newsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-open-news]");
      if (!btn) return;
      openNewsModal(btn.dataset.openNews, btn);
    });
  }

  if (newsModalCloseBtn) newsModalCloseBtn.addEventListener("click", closeNewsModal);
  if (newsModal) {
    newsModal.addEventListener("click", (event) => {
      if (event.target === newsModal) closeNewsModal();
    });
  }

  renderNews();

  // Phím tắt Escape & mũi tên trái/phải cho thư viện ảnh
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePropertyModal();
      closeNewsModal();
      closeDrawer();
    } else if (propModal && propModal.classList.contains("is-open")) {
      if (event.key === "ArrowLeft" && activeGalleryImages.length > 1) {
        activeGalleryIndex =
          (activeGalleryIndex - 1 + activeGalleryImages.length) % activeGalleryImages.length;
        updateGalleryView();
      } else if (event.key === "ArrowRight" && activeGalleryImages.length > 1) {
        activeGalleryIndex = (activeGalleryIndex + 1) % activeGalleryImages.length;
        updateGalleryView();
      }
    }
  });

  /* ========================================================================
     6. Sao chép hotline & Biểu mẫu tư vấn kết nối nhanh Zalo / Điện thoại
     ======================================================================== */
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", () => {
      copyToClipboard(PHONE_RAW, `Đã sao chép hotline & Zalo: ${PHONE_DISPLAY}`);
    });
  }

  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const phoneInput = document.getElementById("contact-phone");
  const areaInput = document.getElementById("contact-area");
  const messageInput = document.getElementById("contact-message");
  const errorName = document.getElementById("error-name");
  const errorPhone = document.getElementById("error-phone");
  const formFeedback = document.getElementById("form-feedback");

  const clearFieldError = (inputEl, errorEl) => {
    if (inputEl) inputEl.classList.remove("has-error");
    if (errorEl) errorEl.textContent = "";
  };

  if (nameInput) nameInput.addEventListener("input", () => clearFieldError(nameInput, errorName));
  if (phoneInput) phoneInput.addEventListener("input", () => clearFieldError(phoneInput, errorPhone));

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = nameInput ? nameInput.value.trim() : "";
      const rawPhone = phoneInput ? phoneInput.value.trim() : "";
      const digitsOnly = rawPhone.replace(/[\s.-]/g, "");
      const selectedArea = areaInput ? areaInput.value : "Lâm Hà & Vùng ven Đà Lạt";
      const note = messageInput ? messageInput.value.trim() : "";

      let hasError = false;

      if (fullName.length < 2) {
        if (nameInput) nameInput.classList.add("has-error");
        if (errorName) errorName.textContent = "Vui lòng nhập họ và tên của bạn.";
        hasError = true;
      } else {
        clearFieldError(nameInput, errorName);
      }

      if (!/^(\+84|0)\d{8,10}$/.test(digitsOnly)) {
        if (phoneInput) phoneInput.classList.add("has-error");
        if (errorPhone) {
          errorPhone.textContent = "Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).";
        }
        hasError = true;
      } else {
        clearFieldError(phoneInput, errorPhone);
      }

      if (hasError) {
        if (formFeedback) formFeedback.classList.remove("is-visible");
        return;
      }

      const inquirySummary = [
        `[Yêu cầu tư vấn PHAMNGOCQUYNH.COM]`,
        `Họ tên: ${fullName}`,
        `SĐT: ${rawPhone}`,
        `Khu vực: ${selectedArea}`,
        note ? `Nhu cầu: ${note}` : null
      ]
        .filter(Boolean)
        .join(" | ");

      if (formFeedback) {
        formFeedback.innerHTML = "";
        const heading = document.createElement("strong");
        heading.textContent = `Cảm ơn ${fullName}! `;

        const desc = document.createElement("span");
        desc.textContent =
          "Nội dung tư vấn của bạn đã sẵn sàng. Hãy sao chép để dán trực tiếp vào Zalo hoặc gọi ngay hotline bên dưới:";

        const actionsWrap = document.createElement("div");
        actionsWrap.className = "feedback-actions";

        const copySummaryBtn = document.createElement("button");
        copySummaryBtn.type = "button";
        copySummaryBtn.className = "btn btn-forest btn-sm";
        copySummaryBtn.textContent = "Sao chép nội dung gửi Zalo";
        copySummaryBtn.addEventListener("click", () => {
          copyToClipboard(inquirySummary, "Đã sao chép nội dung — bạn chỉ cần dán vào Zalo!");
        });

        const zaloLink = document.createElement("a");
        zaloLink.href = ZALO_URL;
        zaloLink.target = "_blank";
        zaloLink.rel = "noopener noreferrer";
        zaloLink.className = "btn btn-zalo btn-sm";
        zaloLink.textContent = "Mở Zalo 0901.599.529";

        const callLink = document.createElement("a");
        callLink.href = `tel:${PHONE_RAW}`;
        callLink.className = "btn btn-outline-forest btn-sm";
        callLink.textContent = `Gọi ${PHONE_DISPLAY}`;

        actionsWrap.appendChild(copySummaryBtn);
        actionsWrap.appendChild(zaloLink);
        actionsWrap.appendChild(callLink);

        formFeedback.appendChild(heading);
        formFeedback.appendChild(desc);
        formFeedback.appendChild(actionsWrap);
        formFeedback.classList.add("is-visible");
      }

      showToast("Đã chuẩn bị nội dung tư vấn — bạn có thể gửi ngay qua Zalo!");
    });
  }

  /* ========================================================================
     7. Hiệu ứng xuất hiện nhẹ nhàng & Năm hiện tại
     ======================================================================== */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));

    setTimeout(() => {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    }, 1800);
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
