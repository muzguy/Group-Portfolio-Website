/**
 * Group 6 Portfolio — Interactive Vanilla JavaScript
 * L&T EduTech "IT World Essentials — Set 3, Project 2"
 * Handles: Theme & Accent persistence, Skill & Project filtering,
 *          Bootstrap Project Detail Modal, Enrollment Copy/Preview,
 *          and Client-Side Contact Form Validation.
 */

(function () {
  "use strict";

  const STORAGE_THEME_KEY = "g6_portfolio_theme";
  const STORAGE_ACCENT_KEY = "g6_portfolio_accent";

  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndAccent();
    initSkillFilter();
    initProjectFilter();
    initProjectModal();
    initCopyEnrollment();
    initPendingEnrollmentPreview();
    initContactForm();
    initPrintButtons();
  });

  /* ------------------------------------------------------------------------
     1. Theme (Light/Dark) & Accent Color Switcher
     ------------------------------------------------------------------------ */
  function initThemeAndAccent() {
    const root = document.documentElement;
    const defaultAccent = document.body.dataset.defaultAccent || "cobalt";

    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || "light";
    const savedAccent = localStorage.getItem(STORAGE_ACCENT_KEY) || defaultAccent;

    applyTheme(savedTheme);
    applyAccent(savedAccent);

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
      });
    }

    const accentButtons = document.querySelectorAll("[data-set-accent]");
    accentButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-set-accent");
        if (!chosen) return;
        applyAccent(chosen);
        localStorage.setItem(STORAGE_ACCENT_KEY, chosen);
      });
    });

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      const icon = document.getElementById("themeToggleIcon");
      const label = document.getElementById("themeToggleLabel");
      if (icon) {
        icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
      }
      if (label) {
        label.textContent = theme === "dark" ? "Light" : "Dark";
      }
      if (themeBtn) {
        themeBtn.setAttribute(
          "aria-label",
          theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
        );
      }
    }

    function applyAccent(accent) {
      root.setAttribute("data-accent", accent);
      document.querySelectorAll("[data-set-accent]").forEach((dot) => {
        const isActive = dot.getAttribute("data-set-accent") === accent;
        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-pressed", String(isActive));
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Interactive Skill Filter
     ------------------------------------------------------------------------ */
  function initSkillFilter() {
    const filterGroup = document.getElementById("skillsFilterGroup");
    const skillItems = document.querySelectorAll(".skill-item");
    const countBadge = document.getElementById("skillsVisibleCount");
    const emptyNotice = document.getElementById("skillsEmptyState");

    if (!filterGroup || skillItems.length === 0) return;

    const buttons = filterGroup.querySelectorAll("[data-skill-filter]");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-skill-filter") || "all";

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        let visibleCount = 0;
        skillItems.forEach((item) => {
          const itemCategories = (item.getAttribute("data-skill-category") || "")
            .split(",")
            .map((c) => c.trim().toLowerCase());

          const matches = category === "all" || itemCategories.includes(category.toLowerCase());
          item.classList.toggle("is-hidden", !matches);
          if (matches) visibleCount += 1;
        });

        if (countBadge) {
          countBadge.textContent = `Showing ${visibleCount} of ${skillItems.length} skills`;
        }
        if (emptyNotice) {
          emptyNotice.classList.toggle("d-none", visibleCount > 0);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Project Category Filter
     ------------------------------------------------------------------------ */
  function initProjectFilter() {
    const filterGroup = document.getElementById("projectsFilterGroup");
    const projectItems = document.querySelectorAll(".project-item");
    const countBadge = document.getElementById("projectsVisibleCount");

    if (!filterGroup || projectItems.length === 0) return;

    const buttons = filterGroup.querySelectorAll("[data-project-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-project-filter") || "all";

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        let visible = 0;
        projectItems.forEach((item) => {
          const itemCat = (item.getAttribute("data-project-category") || "").toLowerCase();
          const matches = category === "all" || itemCat === category.toLowerCase();
          item.classList.toggle("is-hidden", !matches);
          if (matches) visible += 1;
        });

        if (countBadge) {
          countBadge.textContent = `Showing ${visible} of ${projectItems.length} projects`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Project Detail Modal (Bootstrap 5)
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modalEl = document.getElementById("projectDetailModal");
    if (!modalEl || typeof bootstrap === "undefined") return;

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);

    const titleEl = document.getElementById("modalProjectTitle");
    const categoryEl = document.getElementById("modalProjectCategory");
    const termEl = document.getElementById("modalProjectTerm");
    const summaryEl = document.getElementById("modalProjectSummary");
    const problemEl = document.getElementById("modalProjectProblem");
    const approachEl = document.getElementById("modalProjectApproach");
    const outcomeEl = document.getElementById("modalProjectOutcome");
    const techListEl = document.getElementById("modalProjectTech");
    const highlightsEl = document.getElementById("modalProjectHighlights");

    document.querySelectorAll("[data-project-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const data = trigger.dataset;

        if (titleEl) titleEl.textContent = data.title || "Project Details";
        if (categoryEl) categoryEl.textContent = data.category || "Course Project";
        if (termEl) termEl.textContent = data.term || "B.Tech CSE · 2026";
        if (summaryEl) summaryEl.textContent = data.summary || "";
        if (problemEl) problemEl.textContent = data.problem || "";
        if (approachEl) approachEl.textContent = data.approach || "";
        if (outcomeEl) outcomeEl.textContent = data.outcome || "";

        if (techListEl) {
          techListEl.innerHTML = "";
          (data.tech || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
            .forEach((tech) => {
              const span = document.createElement("span");
              span.className = "tech-tag";
              span.textContent = tech;
              techListEl.appendChild(span);
            });
        }

        if (highlightsEl) {
          highlightsEl.innerHTML = "";
          (data.highlights || "")
            .split("|")
            .map((h) => h.trim())
            .filter(Boolean)
            .forEach((point) => {
              const li = document.createElement("li");
              li.className = "mb-1";
              li.textContent = point;
              highlightsEl.appendChild(li);
            });
        }

        modalInstance.show();
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Copy Enrollment ID Utility
     ------------------------------------------------------------------------ */
  function initCopyEnrollment() {
    document.querySelectorAll("[data-copy-enrollment]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetSelector = btn.getAttribute("data-copy-target");
        const targetEl = targetSelector ? document.querySelector(targetSelector) : null;
        const textToCopy = targetEl
          ? targetEl.textContent.trim()
          : btn.getAttribute("data-copy-enrollment") || "";

        if (!textToCopy) return;

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
          }
          const originalHTML = btn.innerHTML;
          btn.innerHTML = '<i class="bi bi-check2 me-1"></i>Copied';
          btn.disabled = true;
          setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.disabled = false;
          }, 1500);
        } catch {
          // Clipboard access may be restricted in non-secure file:// contexts
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Editable Placeholder Preview for Pending Enrollment (Jatin Sharma)
     ------------------------------------------------------------------------ */
  function initPendingEnrollmentPreview() {
    const toggleBtn = document.getElementById("editEnrollmentBtn");
    const editorBox = document.getElementById("enrollmentEditorBox");
    const input = document.getElementById("enrollmentPreviewInput");
    const applyBtn = document.getElementById("applyEnrollmentPreviewBtn");
    const resetBtn = document.getElementById("resetEnrollmentPreviewBtn");
    const displayEls = document.querySelectorAll("[data-pending-enrollment-display]");
    const pendingTag = document.getElementById("enrollmentPendingTag");

    if (!toggleBtn || !editorBox || !input) return;

    const DEFAULT_ID = "26SCSE1010XXX";

    toggleBtn.addEventListener("click", () => {
      editorBox.classList.toggle("d-none");
      if (!editorBox.classList.contains("d-none")) {
        input.focus();
      }
    });

    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const cleaned = input.value.trim().toUpperCase();
        const pattern = /^26SCSE1010\d{3}$/;
        if (!pattern.test(cleaned)) {
          input.classList.add("is-invalid");
          return;
        }
        input.classList.remove("is-invalid");
        displayEls.forEach((el) => {
          el.textContent = cleaned;
        });
        if (pendingTag) {
          pendingTag.textContent = "Preview Set";
          pendingTag.classList.add("bg-success-subtle", "text-success");
        }
        editorBox.classList.add("d-none");
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        input.value = "";
        input.classList.remove("is-invalid");
        displayEls.forEach((el) => {
          el.textContent = DEFAULT_ID;
        });
        if (pendingTag) {
          pendingTag.textContent = "Enrollment Pending";
          pendingTag.classList.remove("bg-success-subtle", "text-success");
        }
        editorBox.classList.add("d-none");
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Client-Side Validation
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const topicSelect = document.getElementById("contactTopic");
    const messageInput = document.getElementById("contactMessage");
    const consentCheck = document.getElementById("contactConsent");
    const charCount = document.getElementById("messageCharCount");
    const successAlert = document.getElementById("contactSuccessAlert");
    const successDetails = document.getElementById("contactSuccessDetails");
    const recipientName = form.getAttribute("data-member-name") || "Team Member";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (messageInput && charCount) {
      const updateCounter = () => {
        const len = messageInput.value.length;
        charCount.textContent = `${len} / 500 characters`;
      };
      messageInput.addEventListener("input", updateCounter);
      updateCounter();
    }

    const validators = {
      name: () => {
        const val = nameInput.value.trim();
        const valid = val.length >= 2 && /^[a-zA-Z\s.'-]+$/.test(val);
        setFieldState(nameInput, valid);
        return valid;
      },
      email: () => {
        const val = emailInput.value.trim();
        const valid = emailRegex.test(val);
        setFieldState(emailInput, valid);
        return valid;
      },
      topic: () => {
        const valid = topicSelect.value.trim() !== "";
        setFieldState(topicSelect, valid);
        return valid;
      },
      message: () => {
        const val = messageInput.value.trim();
        const valid = val.length >= 15 && val.length <= 500;
        setFieldState(messageInput, valid);
        return valid;
      },
      consent: () => {
        const valid = consentCheck.checked;
        setFieldState(consentCheck, valid);
        return valid;
      }
    };

    nameInput.addEventListener("input", () => {
      if (form.classList.contains("was-validated-custom") || nameInput.value.trim().length > 0) {
        validators.name();
      }
    });
    emailInput.addEventListener("input", () => {
      if (form.classList.contains("was-validated-custom") || emailInput.value.trim().length > 0) {
        validators.email();
      }
    });
    topicSelect.addEventListener("change", validators.topic);
    messageInput.addEventListener("input", () => {
      if (form.classList.contains("was-validated-custom") || messageInput.value.trim().length > 0) {
        validators.message();
      }
    });
    consentCheck.addEventListener("change", validators.consent);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("was-validated-custom");

      const results = [
        validators.name(),
        validators.email(),
        validators.topic(),
        validators.message(),
        validators.consent()
      ];

      const allValid = results.every(Boolean);

      if (!allValid) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        if (successAlert) successAlert.classList.add("d-none");
        return;
      }

      if (successAlert && successDetails) {
        const sender = nameInput.value.trim();
        const topicText = topicSelect.options[topicSelect.selectedIndex].text;
        const timeString = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        });

        successDetails.textContent = `Thank you, ${sender}. Your message regarding "${topicText}" for ${recipientName} passed validation and was queued at ${timeString}.`;
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      form.reset();
      form.classList.remove("was-validated-custom");
      [nameInput, emailInput, topicSelect, messageInput, consentCheck].forEach((el) => {
        el.classList.remove("is-valid", "is-invalid");
      });
      if (charCount) charCount.textContent = "0 / 500 characters";
    });

    function setFieldState(field, isValid) {
      field.classList.toggle("is-valid", isValid);
      field.classList.toggle("is-invalid", !isValid);
    }
  }

  /* ------------------------------------------------------------------------
     8. Print Profile Trigger
     ------------------------------------------------------------------------ */
  function initPrintButtons() {
    document.querySelectorAll('[data-action="print-profile"]').forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });
  }
})();
