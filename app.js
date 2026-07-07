// CivicEase AI - Main Application Controller

document.addEventListener("DOMContentLoaded", () => {
  // Initialize AI engine
  const ai = new CivicAIEngine();

  // App State
  const state = {
    currentTab: "dashboard",
    currentLanguage: localStorage.getItem('civic_lang') || "en",
    currentTheme: localStorage.getItem('civic_theme') || "dark",
    complaints: [
      {
        id: "CV-4091",
        title: "Broken Manhole on 5th Avenue",
        category: "roads",
        location: "5th Avenue near Public Library",
        description: "A deep manhole cover is completely broken. Cars are swerving to avoid it. High risk for accidents.",
        status: "resolved",
        date: "June 28, 2026",
        priority: "high",
        timeline: ["submitted", "review", "assigned", "resolved"]
      },
      {
        id: "CV-4105",
        title: "Water Pipeline Leakage",
        category: "water",
        location: "Opposite Grand Mall Crossing",
        description: "Fresh water is gushing out of a main pipe crack on the sidewalk. Creating large pool of water.",
        status: "assigned",
        date: "July 02, 2026",
        priority: "medium",
        timeline: ["submitted", "review", "assigned"]
      }
    ],
    chatHistory: [
      {
        sender: "bot",
        text: "welcome", // Key to welcome string
        time: "10:59 AM"
      }
    ],
    uploadedPhoto: null
  };

  // Cache DOM Elements
  const DOM = {
    body: document.body,
    navButtons: document.querySelectorAll(".sidebar-nav .nav-item"),
    tabViews: document.querySelectorAll(".tab-view"),
    
    // Quick Actions
    actionChat: document.querySelector("[data-action='goto-chat']"),
    actionReport: document.querySelector("[data-action='goto-report']"),
    actionCheck: document.querySelector("[data-action='goto-eligibility']"),
    
    // Top Navbar
    apiStatusText: document.getElementById("txt-api-status-text"),
    apiStatusBadge: document.getElementById("api-status-badge"),
    themeQuickBtn: document.getElementById("theme-quick-btn"),
    quickLangDropdown: document.getElementById("quick-lang-dropdown"),
    mobileToggle: document.getElementById("mobile-toggle"),
    sidebar: document.getElementById("app-sidebar"),
    
    // Dashboard Stats
    statActive: document.getElementById("stat-active-count"),
    statResolved: document.getElementById("stat-resolved-count"),
    statEligible: document.getElementById("stat-eligible-count"),
    
    // Chat components
    chatMessagesBox: document.getElementById("chat-messages-box"),
    chatTextInput: document.getElementById("chat-text-input"),
    chatSendTrigger: document.getElementById("chat-send-trigger"),
    chatClearHistory: document.getElementById("chat-clear-history"),
    suggestBtns: document.querySelectorAll(".suggest-btn"),
    
    // Grievances Subtabs
    tabBtnForm: document.getElementById("tab-btn-form"),
    tabBtnTracker: document.getElementById("tab-btn-tracker"),
    subPanelForm: document.getElementById("sub-view-grievance-form"),
    subPanelTracker: document.getElementById("sub-view-grievance-tracker"),
    
    // Grievance Form
    grievanceForm: document.getElementById("grievance-submit-form"),
    issueTitleInput: document.getElementById("grievance-title-input"),
    categorySelect: document.getElementById("grievance-category-select"),
    locationInput: document.getElementById("grievance-location-input"),
    descTextarea: document.getElementById("grievance-desc-textarea"),
    photoUploadClicker: document.getElementById("photo-upload-clicker"),
    photoFileInput: document.getElementById("grievance-photo-file"),
    photoPreviewBox: document.getElementById("photo-preview-box"),
    photoPreviewImg: document.getElementById("photo-preview-img"),
    photoRemoveBtn: document.getElementById("photo-remove-btn"),
    btnGrievanceSubmit: document.getElementById("btn-grievance-submit"),
    
    // Grievance AI Output
    aiLetterPanel: document.getElementById("grievance-ai-results-panel"),
    aiLetterText: document.getElementById("grievance-letter-text"),
    aiEstResolution: document.getElementById("ai-est-resolution"),
    aiIssuePriority: document.getElementById("ai-issue-priority"),
    btnCopyLetter: document.getElementById("btn-copy-letter"),
    complaintsTrackerList: document.getElementById("complaints-list-container"),
    
    // Schemes Directory
    schemeSearchInput: document.getElementById("scheme-search-input"),
    filterButtons: document.querySelectorAll("#filters-buttons-container .filter-btn"),
    schemesListContainer: document.getElementById("schemes-list-container"),
    
    // Schemes Wizard
    wizardQueryForm: document.getElementById("wizard-query-form"),
    wizardAgeInput: document.getElementById("wizard-age-input"),
    wizardIncomeInput: document.getElementById("wizard-income-input"),
    wizardOccSelect: document.getElementById("wizard-occupation-select"),
    wizardResultsBox: document.getElementById("wizard-results-box"),
    wizardSchemesList: document.getElementById("wizard-schemes-list"),
    wizardDocsSection: document.getElementById("wizard-documents-section"),
    wizardDocsChecklist: document.getElementById("wizard-documents-checklist"),
    
    // Policy Simplifier
    simplifierTextInput: document.getElementById("simplifier-text-input"),
    btnSimplifierTrigger: document.getElementById("btn-simplifier-trigger"),
    simplifierResultsBox: document.getElementById("simplifier-results-box"),
    simplifierOutputText: document.getElementById("simplifier-output-text"),
    
    // Settings Page
    settingsForm: document.getElementById("settings-config-form"),
    settingsLangSelect: document.getElementById("settings-lang-select"),
    settingsThemeSelect: document.getElementById("settings-theme-select"),
    settingsApiKeyInput: document.getElementById("settings-apikey-input"),
    settingsSaveToast: document.getElementById("settings-save-toast"),
    btnSaveSettings: document.getElementById("btn-save-settings"),
    
    // Aadhaar Verification DOM cache
    aadhaarNumInput: document.getElementById("aadhaar-num-input"),
    aadhaarStatusBadge: document.getElementById("aadhaar-status-badge"),
    aadhaarBadgeIcon: document.getElementById("aadhaar-badge-icon"),
    aadhaarBadgeText: document.getElementById("aadhaar-badge-text"),
    aadhaarUploadZone: document.getElementById("aadhaar-upload-zone"),
    aadhaarFileInput: document.getElementById("aadhaar-file-input"),
    aadhaarOcrResults: document.getElementById("aadhaar-ocr-results"),
    ocrValName: document.getElementById("ocr-val-name"),
    ocrValAge: document.getElementById("ocr-val-age"),
    ocrValGender: document.getElementById("ocr-val-gender"),
    ocrValNumber: document.getElementById("ocr-val-number"),
    btnVerifyAadhaar: document.getElementById("btn-verify-aadhaar"),
    btnDemoAadhaar: document.getElementById("btn-demo-aadhaar"),
    btnAutofillWizard: document.getElementById("btn-autofill-wizard"),
    
    // Global Scheme Search
    btnGlobalAiSearch: document.getElementById("btn-global-ai-search")
  };

  // Initialize App
  function init() {
    applyTheme(state.currentTheme);
    applyLanguage(state.currentLanguage);
    updateApiStatusBadge();
    
    // Sync Settings form inputs
    DOM.settingsLangSelect.value = state.currentLanguage;
    DOM.settingsThemeSelect.value = state.currentTheme;
    DOM.settingsApiKeyInput.value = localStorage.getItem('gemini_api_key') || "";
    DOM.quickLangDropdown.value = state.currentLanguage;

    // Render components
    renderStats();
    renderSchemesList();
    renderComplaintsTracker();
    renderChatMessages();

    // Setup Lucide icons
    lucide.createIcons();
    
    registerEventListeners();
  }

  // Register all Event Handlers
  function registerEventListeners() {
    // Sidebar Tabs Router
    DOM.navButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const targetTab = btn.getAttribute("data-target");
        switchTab(targetTab);
        if (window.innerWidth <= 768) {
          DOM.sidebar.classList.remove("mobile-open");
        }
      });
    });

    // Mobile Toggle Navigation Drawer
    DOM.mobileToggle.addEventListener("click", () => {
      DOM.sidebar.classList.add("mobile-open");
    });

    // Close drawer when clicking outside it
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 768 && 
          !DOM.sidebar.contains(e.target) && 
          !DOM.mobileToggle.contains(e.target) && 
          DOM.sidebar.classList.contains("mobile-open")) {
        DOM.sidebar.classList.remove("mobile-open");
      }
    });

    // Dashboard Quick Actions
    DOM.actionChat.addEventListener("click", () => switchTab("companion"));
    DOM.actionReport.addEventListener("click", () => {
      switchTab("grievances");
      switchSubTab("form");
    });
    DOM.actionCheck.addEventListener("click", () => {
      switchTab("schemes");
      // Scroll wizard into view on small screens
      DOM.wizardQueryForm.scrollIntoView({ behavior: 'smooth' });
    });

    // Quick Language select top-navbar
    DOM.quickLangDropdown.addEventListener("change", (e) => {
      const selectedLang = e.target.value;
      state.currentLanguage = selectedLang;
      localStorage.setItem('civic_lang', selectedLang);
      DOM.settingsLangSelect.value = selectedLang;
      applyLanguage(selectedLang);
    });

    // Theme Toggle quick-btn
    DOM.themeQuickBtn.addEventListener("click", () => {
      const nextTheme = state.currentTheme === "dark" ? "light" : "dark";
      state.currentTheme = nextTheme;
      localStorage.setItem('civic_theme', nextTheme);
      DOM.settingsThemeSelect.value = nextTheme;
      applyTheme(nextTheme);
    });

    // Chat clear history
    DOM.chatClearHistory.addEventListener("click", () => {
      state.chatHistory = [{ sender: "bot", text: "welcome", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
      renderChatMessages();
    });

    // Chat suggested chip prompts
    DOM.suggestBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-prompt");
        DOM.chatTextInput.value = text;
        triggerChatSubmission();
      });
    });

    // Chat text area inputs
    DOM.chatTextInput.addEventListener("input", () => {
      const text = DOM.chatTextInput.value.trim();
      DOM.chatSendTrigger.disabled = text === "";
      
      // Auto-grow height
      DOM.chatTextInput.style.height = "auto";
      DOM.chatTextInput.style.height = (DOM.chatTextInput.scrollHeight) + "px";
    });

    DOM.chatTextInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        triggerChatSubmission();
      }
    });

    // Chat send button click
    DOM.chatSendTrigger.addEventListener("click", () => {
      triggerChatSubmission();
    });

    // Grievances Subtabs
    DOM.tabBtnForm.addEventListener("click", () => switchSubTab("form"));
    DOM.tabBtnTracker.addEventListener("click", () => switchSubTab("tracker"));

    // Grievance Photo upload zone
    DOM.photoUploadClicker.addEventListener("click", () => {
      DOM.photoFileInput.click();
    });

    DOM.photoFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          state.uploadedPhoto = event.target.result;
          DOM.photoPreviewImg.src = event.target.result;
          DOM.photoUploadClicker.style.display = "none";
          DOM.photoPreviewBox.style.display = "block";
        };
        reader.readAsDataURL(file);
      }
    });

    DOM.photoRemoveBtn.addEventListener("click", () => {
      state.uploadedPhoto = null;
      DOM.photoFileInput.value = "";
      DOM.photoPreviewImg.src = "";
      DOM.photoPreviewBox.style.display = "none";
      DOM.photoUploadClicker.style.display = "block";
    });

    // Grievance form submit pipeline
    DOM.grievanceForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const title = DOM.issueTitleInput.value.trim();
      const category = DOM.categorySelect.value;
      const location = DOM.locationInput.value.trim();
      const description = DOM.descTextarea.value.trim();

      if (!title || !category || !location || !description) return;

      DOM.btnGrievanceSubmit.disabled = true;
      DOM.btnGrievanceSubmit.textContent = state.currentLanguage === "hi" ? "AI विश्लेषण जारी है..." : 
                                            state.currentLanguage === "es" ? "Analizando con IA..." :
                                            state.currentLanguage === "fr" ? "Analyse IA en cours..." : "Analyzing with AI...";

      try {
        const letter = await ai.draftGrievanceLetter(title, category, description, location, state.currentLanguage);
        
        // Generate new complaint record
        const refId = `CV-${Math.floor(1000 + Math.random() * 9000)}`;
        const dateStr = new Date().toLocaleDateString(state.currentLanguage === "en" ? 'en-US' : state.currentLanguage, {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        // Priority and Resolution estimation based on simple category rule
        let priority = "medium";
        let resDays = "5 Days";
        if (category === "roads" || category === "electricity") {
          priority = "high";
          resDays = "3 Days";
        } else if (category === "safety") {
          priority = "high";
          resDays = "2 Days";
        } else if (category === "waste") {
          priority = "low";
          resDays = "7 Days";
        }

        const newComplaint = {
          id: refId,
          title: title,
          category: category,
          location: location,
          description: description,
          status: "submitted",
          date: dateStr,
          priority: priority,
          timeline: ["submitted"]
        };

        // Add to state and save
        state.complaints.unshift(newComplaint);
        
        // Render letter output
        DOM.aiLetterText.textContent = letter;
        
        // Translate Badge status text
        const labels = UI_TRANSLATIONS[state.currentLanguage];
        const priorityLabel = priority.charAt(0).toUpperCase() + priority.slice(1);
        DOM.aiEstResolution.textContent = `${labels.statusSubmitted}: ${resDays}`;
        DOM.aiIssuePriority.textContent = `Priority: ${priorityLabel}`;
        
        // Remove priority styling first
        DOM.aiIssuePriority.className = "badge priority";
        DOM.aiIssuePriority.classList.add(`${priority}-priority`);

        DOM.aiLetterPanel.style.display = "block";
        DOM.aiLetterPanel.scrollIntoView({ behavior: 'smooth' });

        // Reset form & photo
        DOM.grievanceForm.reset();
        if (state.uploadedPhoto) {
          DOM.photoRemoveBtn.click();
        }

        // Update indicators
        renderStats();
        renderComplaintsTracker();
      } catch (err) {
        alert("Error drafting letter: " + err.message);
      } finally {
        DOM.btnGrievanceSubmit.disabled = false;
        DOM.btnGrievanceSubmit.textContent = UI_TRANSLATIONS[state.currentLanguage].formSubmit;
      }
    });

    // Copy Grievance Letter
    DOM.btnCopyLetter.addEventListener("click", () => {
      navigator.clipboard.writeText(DOM.aiLetterText.textContent);
      const originalText = DOM.btnCopyLetter.innerHTML;
      
      DOM.btnCopyLetter.innerHTML = `<i data-lucide="check"></i> <span>${UI_TRANSLATIONS[state.currentLanguage].copiedAlert}</span>`;
      lucide.createIcons();
      
      setTimeout(() => {
        DOM.btnCopyLetter.innerHTML = originalText;
        lucide.createIcons();
      }, 2000);
    });

    // Schemes Directory Search & Filter
    DOM.schemeSearchInput.addEventListener("input", renderSchemesList);

    DOM.filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        DOM.filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderSchemesList();
      });
    });

    // Eligibility Wizard Submission
    DOM.wizardQueryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const age = parseInt(DOM.wizardAgeInput.value);
      const income = parseInt(DOM.wizardIncomeInput.value);
      const occupation = DOM.wizardOccSelect.value;

      if (isNaN(age) || isNaN(income) || !occupation) return;

      evaluateEligibility(age, income, occupation);
    });

    // Policy Simplifier trigger
    DOM.btnSimplifierTrigger.addEventListener("click", async () => {
      const text = DOM.simplifierTextInput.value.trim();
      if (!text) return;

      DOM.btnSimplifierTrigger.disabled = true;
      DOM.btnSimplifierTrigger.innerHTML = `<i data-lucide="loader" class="animate-spin"></i> <span>Simplifying...</span>`;
      lucide.createIcons();

      try {
        const simplified = await ai.simplifyPolicy(text, state.currentLanguage);
        
        // Basic parser for mock/AI formatting headers & list conversion
        DOM.simplifierOutputText.innerHTML = formatMarkdown(simplified);
        DOM.simplifierResultsBox.style.display = "block";
        DOM.simplifierResultsBox.scrollIntoView({ behavior: 'smooth' });
      } catch (err) {
        alert("Error simplifying policy: " + err.message);
      } finally {
        DOM.btnSimplifierTrigger.disabled = false;
        DOM.btnSimplifierTrigger.innerHTML = `<i data-lucide="sparkles"></i> <span>${UI_TRANSLATIONS[state.currentLanguage].simplifierBtn}</span>`;
        lucide.createIcons();
      }
    });

    // Settings save form
    DOM.settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const selectedLang = DOM.settingsLangSelect.value;
      const selectedTheme = DOM.settingsThemeSelect.value;
      const apiKey = DOM.settingsApiKeyInput.value.trim();

      // Write settings
      state.currentLanguage = selectedLang;
      state.currentTheme = selectedTheme;
      localStorage.setItem('civic_lang', selectedLang);
      localStorage.setItem('civic_theme', selectedTheme);
      
      if (apiKey) {
        localStorage.setItem('gemini_api_key', apiKey);
      } else {
        localStorage.removeItem('gemini_api_key');
      }

      // Sync quick selects
      DOM.quickLangDropdown.value = selectedLang;

      // Apply
      applyTheme(selectedTheme);
      applyLanguage(selectedLang);
      updateApiStatusBadge();
      renderStats();
      renderSchemesList();
      renderComplaintsTracker();

      // Show toast
      DOM.settingsSaveToast.classList.add("show");
      setTimeout(() => {
        DOM.settingsSaveToast.classList.remove("show");
      }, 3000);
    });

    // Aadhaar Input Formatting (groups of 4)
    if (DOM.aadhaarNumInput) {
      DOM.aadhaarNumInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.length > 12) val = val.substring(0, 12);
        
        // Format as XXXX XXXX XXXX
        let formatted = "";
        for (let i = 0; i < val.length; i++) {
          if (i > 0 && i % 4 === 0) formatted += " ";
          formatted += val[i];
        }
        e.target.value = formatted;
        
        // Clear badges on edit
        DOM.aadhaarStatusBadge.style.display = "none";
      });
    }

    // Aadhaar Button Verification (Verhoeff)
    if (DOM.btnVerifyAadhaar) {
      DOM.btnVerifyAadhaar.addEventListener("click", () => {
        const value = DOM.aadhaarNumInput.value;
        const isValid = validateAadhaarChecksum(value);
        const dict = UI_TRANSLATIONS[state.currentLanguage];
        
        DOM.aadhaarStatusBadge.style.display = "flex";
        if (isValid) {
          DOM.aadhaarStatusBadge.className = "verification-badge success";
          DOM.aadhaarBadgeIcon.setAttribute("data-lucide", "check-circle");
          DOM.aadhaarBadgeText.textContent = dict.aadhaarStatusVerified;
          
          // Trigger mock/real autofill metadata
          showAadhaarOCRResults({
            name: "Aarav Mehta",
            dob: "24/09/1995",
            gender: "Male",
            aadhaar_number: value,
            occupation: "employed"
          });
        } else {
          DOM.aadhaarStatusBadge.className = "verification-badge error";
          DOM.aadhaarBadgeIcon.setAttribute("data-lucide", "alert-circle");
          DOM.aadhaarBadgeText.textContent = dict.aadhaarInvalidErr;
          DOM.aadhaarOcrResults.style.display = "none";
        }
        lucide.createIcons();
      });
    }

    // Aadhaar Upload Zone click & file trigger
    if (DOM.aadhaarUploadZone) {
      DOM.aadhaarUploadZone.addEventListener("click", () => {
        DOM.aadhaarFileInput.click();
      });

      DOM.aadhaarFileInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const dict = UI_TRANSLATIONS[state.currentLanguage];
        DOM.btnVerifyAadhaar.disabled = true;
        DOM.btnVerifyAadhaar.innerHTML = `<span class="ocr-loading-spinner"></span> <span>${dict.aadhaarOcrProcessing}</span>`;
        
        const reader = new FileReader();
        reader.onload = async (event) => {
          try {
            const base64Data = event.target.result;
            const ocrResult = await ai.performAadhaarOCR(file.name, base64Data, state.currentLanguage);
            
            showAadhaarOCRResults(ocrResult);
            
            // Format input value
            DOM.aadhaarNumInput.value = ocrResult.aadhaar_number;
            DOM.aadhaarStatusBadge.style.display = "flex";
            DOM.aadhaarStatusBadge.className = "verification-badge success";
            DOM.aadhaarBadgeIcon.setAttribute("data-lucide", "check-circle");
            DOM.aadhaarBadgeText.textContent = dict.aadhaarStatusVerified;
            lucide.createIcons();
          } catch (err) {
            alert(dict.aadhaarOcrError);
          } finally {
            DOM.btnVerifyAadhaar.disabled = false;
            DOM.btnVerifyAadhaar.textContent = dict.aadhaarVerifyBtn;
          }
        };
        reader.readAsDataURL(file);
      });
    }

    // Load Demo Card (Mock OCR)
    if (DOM.btnDemoAadhaar) {
      DOM.btnDemoAadhaar.addEventListener("click", async () => {
        const dict = UI_TRANSLATIONS[state.currentLanguage];
        DOM.btnVerifyAadhaar.disabled = true;
        DOM.btnVerifyAadhaar.innerHTML = `<span class="ocr-loading-spinner"></span> <span>${dict.aadhaarOcrProcessing}</span>`;
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockResult = {
          name: "Devendra Nath Sharma",
          dob: "12/04/1961",
          gender: "Male",
          aadhaar_number: "5291 8304 7412", // Valid Verhoeff checksum
          occupation: "senior"
        };

        showAadhaarOCRResults(mockResult);
        DOM.aadhaarNumInput.value = mockResult.aadhaar_number;
        DOM.aadhaarStatusBadge.style.display = "flex";
        DOM.aadhaarStatusBadge.className = "verification-badge success";
        DOM.aadhaarBadgeIcon.setAttribute("data-lucide", "check-circle");
        DOM.aadhaarBadgeText.textContent = dict.aadhaarStatusVerified;
        
        DOM.btnVerifyAadhaar.disabled = false;
        DOM.btnVerifyAadhaar.textContent = dict.aadhaarVerifyBtn;
        lucide.createIcons();
      });
    }

    // Autofill Wizard from OCR
    if (DOM.btnAutofillWizard) {
      DOM.btnAutofillWizard.addEventListener("click", () => {
        const age = parseInt(DOM.ocrValAge.textContent);
        const occupation = DOM.ocrValGender.getAttribute("data-occupation") || "employed";
        
        if (!isNaN(age)) {
          DOM.wizardAgeInput.value = age;
        }
        DOM.wizardOccSelect.value = occupation;
        
        DOM.wizardQueryForm.scrollIntoView({ behavior: 'smooth' });
        evaluateEligibility(age, 35000, occupation);
        
        const toast = DOM.settingsSaveToast;
        const msg = document.getElementById("txt-settings-saved-msg");
        msg.textContent = state.currentLanguage === "hi" ? "पात्रता फ़ॉर्म ऑटो-फिल किया गया!" : "Eligibility Wizard autofilled!";
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
      });
    }

    // Global AI Schemes search pipeline
    if (DOM.btnGlobalAiSearch) {
      DOM.btnGlobalAiSearch.addEventListener("click", async () => {
        const query = DOM.schemeSearchInput.value.trim();
        if (!query) return;

        const dict = UI_TRANSLATIONS[state.currentLanguage];
        DOM.btnGlobalAiSearch.disabled = true;
        const originalHtml = DOM.btnGlobalAiSearch.innerHTML;
        DOM.btnGlobalAiSearch.innerHTML = `<span class="ocr-loading-spinner"></span> <span>Searching...</span>`;
        
        DOM.schemesListContainer.innerHTML = `
          <div style="text-align:center; padding: 48px; color: var(--text-secondary);">
            <span class="ocr-loading-spinner" style="width:24px; height:24px; margin-bottom:12px;"></span>
            <p>${dict.globalSearchRunning}</p>
          </div>
        `;

        try {
          const globalSchemes = await ai.searchGlobalSchemes(query, state.currentLanguage);
          renderGlobalSchemesResults(globalSchemes);
        } catch (err) {
          DOM.schemesListContainer.innerHTML = `<p style="text-align:center; padding: 24px; color: var(--accent-red);">Error: ${err.message}</p>`;
        } finally {
          DOM.btnGlobalAiSearch.disabled = false;
          DOM.btnGlobalAiSearch.innerHTML = originalHtml;
        }
      });
    }
  }

  // SPA views switcher
  function switchTab(tabId) {
    state.currentTab = tabId;
    
    // Update nav states
    DOM.navButtons.forEach(btn => {
      if (btn.getAttribute("data-target") === tabId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Update viewport visibility
    DOM.tabViews.forEach(view => {
      if (view.id === `view-${tabId}`) {
        view.classList.add("active");
      } else {
        view.classList.remove("active");
      }
    });

    // Focus / Scroll management
    document.getElementById("main-content-scroll").scrollTop = 0;
  }

  // Grievances subtabs toggle
  function switchSubTab(subTab) {
    if (subTab === "form") {
      DOM.tabBtnForm.classList.add("active");
      DOM.tabBtnTracker.classList.remove("active");
      DOM.subPanelForm.classList.add("active");
      DOM.subPanelTracker.classList.remove("active");
    } else {
      DOM.tabBtnForm.classList.remove("active");
      DOM.tabBtnTracker.classList.add("active");
      DOM.subPanelForm.classList.remove("active");
      DOM.subPanelTracker.classList.add("active");
    }
  }

  // Sync API status indicator in header
  function updateApiStatusBadge() {
    if (ai.isRealTimeActive()) {
      DOM.apiStatusBadge.className = "api-badge online";
      DOM.apiStatusText.textContent = UI_TRANSLATIONS[state.currentLanguage].chatRealTimeActive;
    } else {
      DOM.apiStatusBadge.className = "api-badge offline";
      DOM.apiStatusText.textContent = UI_TRANSLATIONS[state.currentLanguage].chatMockActive;
    }
  }

  // Apply visual theme modes
  function applyTheme(theme) {
    if (theme === "dark") {
      DOM.body.className = "dark-theme";
    } else {
      DOM.body.className = "light-theme";
    }
  }

  // Apply translations to UI nodes dynamically
  function applyLanguage(lang) {
    const dict = UI_TRANSLATIONS[lang];
    if (!dict) return;

    // Apply translations using id mappings
    document.getElementById("meta-title").textContent = dict.appName + " - Smart Citizen Portal";
    DOM.apiStatusText.textContent = ai.isRealTimeActive() ? dict.chatRealTimeActive : dict.chatMockActive;
    
    // Sidebar
    document.getElementById("txt-app-name").textContent = dict.appName;
    document.getElementById("txt-nav-dashboard").textContent = dict.navDashboard;
    document.getElementById("txt-nav-companion").textContent = dict.navCompanion;
    document.getElementById("txt-nav-grievances").textContent = dict.navGrievances;
    document.getElementById("txt-nav-schemes").textContent = dict.navSchemes;
    document.getElementById("txt-nav-settings").textContent = dict.navSettings;
    
    // Dashboard
    document.getElementById("txt-dash-welcome").textContent = dict.dashWelcome;
    document.getElementById("txt-dash-subtitle").textContent = dict.dashSubtitle;
    document.getElementById("txt-dash-stat-active").textContent = dict.dashStatActiveComplaints;
    document.getElementById("txt-dash-stat-resolved").textContent = dict.dashStatResolvedComplaints;
    document.getElementById("txt-dash-stat-score").textContent = dict.dashStatCitizenScore;
    
    document.getElementById("txt-dash-news-title").textContent = dict.dashRecentNews;
    document.getElementById("txt-dash-news-subtitle").textContent = dict.dashRecentNewsSubtitle;
    document.getElementById("txt-news-item1-title").textContent = dict.newsItem1Title;
    document.getElementById("txt-news-item1-desc").textContent = dict.newsItem1Desc;
    document.getElementById("txt-news-item2-title").textContent = dict.newsItem2Title;
    document.getElementById("txt-news-item2-desc").textContent = dict.newsItem2Desc;
    document.getElementById("txt-news-item3-title").textContent = dict.newsItem3Title;
    document.getElementById("txt-news-item3-desc").textContent = dict.newsItem3Desc;
    
    document.getElementById("txt-quick-actions").textContent = dict.quickActions;
    document.getElementById("txt-action-chat").textContent = dict.actionChat;
    document.getElementById("txt-action-report").textContent = dict.actionReport;
    document.getElementById("txt-action-check").textContent = dict.actionCheckEligibility;

    // Chat View
    DOM.chatTextInput.placeholder = dict.chatInputPlaceholder;
    document.getElementById("txt-companion-name").textContent = dict.companionName;
    document.getElementById("txt-companion-subtitle").textContent = dict.companionSubtitle;
    document.getElementById("txt-chat-welcome").textContent = dict.chatWelcomeMsg;

    // Grievances Form View
    document.getElementById("txt-grievance-title").textContent = dict.grievanceTitle;
    document.getElementById("txt-grievance-subtitle").textContent = dict.grievanceSubtitle;
    DOM.tabBtnForm.textContent = dict.tabForm;
    DOM.tabBtnTracker.textContent = dict.tabTracker;
    
    document.getElementById("lbl-form-title").textContent = dict.formIssueTitle;
    DOM.issueTitleInput.placeholder = dict.formIssueTitlePl;
    document.getElementById("lbl-form-category").textContent = dict.formCategory;
    document.getElementById("lbl-form-category-pl").textContent = dict.formCategorySelect;
    document.getElementById("lbl-form-location").textContent = dict.formLocation;
    DOM.locationInput.placeholder = dict.formLocationPl;
    document.getElementById("lbl-form-desc").textContent = dict.formDesc;
    DOM.descTextarea.placeholder = dict.formDescPl;
    document.getElementById("lbl-form-file").textContent = dict.formFile;
    DOM.btnGrievanceSubmit.textContent = dict.formSubmit;

    document.getElementById("txt-ai-letter-title").textContent = dict.grievanceAILetterTitle;
    document.getElementById("txt-ai-letter-desc").textContent = dict.grievanceAILetterDesc;
    document.getElementById("txt-copy-btn").textContent = dict.copyBtn;

    // Grievance Tracker
    document.getElementById("txt-tracker-title").textContent = dict.trackerTitle;
    document.getElementById("txt-tracker-subtitle").textContent = dict.trackerSubtitle;

    // Schemes View
    document.getElementById("txt-schemes-header").textContent = dict.schemesHeader;
    document.getElementById("txt-schemes-subtitle").textContent = dict.schemesSubtitle;
    DOM.schemeSearchInput.placeholder = dict.searchPlaceholder;
    DOM.filterButtons[0].textContent = dict.filterAll;
    DOM.filterButtons[1].textContent = dict.filterStudent;
    DOM.filterButtons[2].textContent = dict.filterSenior;
    DOM.filterButtons[3].textContent = dict.filterBusiness;
    DOM.filterButtons[4].textContent = dict.filterFarmer;

    document.getElementById("txt-wizard-header").textContent = dict.eligibilityWizardHeader;
    document.getElementById("txt-wizard-subtitle").textContent = dict.eligibilityWizardSubtitle;
    document.getElementById("lbl-wizard-age").textContent = dict.ageLabel;
    document.getElementById("lbl-wizard-income").textContent = dict.incomeLabel;
    document.getElementById("lbl-wizard-occupation").textContent = dict.occupationLabel;
    document.getElementById("lbl-wizard-occupation-pl").textContent = dict.occupationPl;
    
    document.getElementById("opt-occ-student").textContent = dict.occStudent;
    document.getElementById("opt-occ-senior").textContent = dict.occSenior;
    document.getElementById("opt-occ-farmer").textContent = dict.occFarmer;
    document.getElementById("opt-occ-business").textContent = dict.occBusiness;
    document.getElementById("opt-occ-employed").textContent = dict.occEmployed;
    document.getElementById("opt-occ-unemployed").textContent = dict.occUnemployed;
    document.getElementById("btn-wizard-check").textContent = dict.checkBtn;

    document.getElementById("txt-simplifier-header").textContent = dict.schemeSimplifierHeader;
    document.getElementById("txt-simplifier-subtitle").textContent = dict.schemeSimplifierSubtitle;
    DOM.simplifierTextInput.placeholder = dict.simplifierPlaceholder;
    document.getElementById("txt-simplifier-btn").textContent = dict.simplifierBtn;

    // Settings View
    document.getElementById("txt-settings-title").textContent = dict.settingsTitle;
    document.getElementById("txt-settings-subtitle").textContent = dict.settingsSubtitle;
    document.getElementById("lbl-settings-lang").textContent = dict.languageLabel;
    document.getElementById("lbl-settings-theme").textContent = dict.themeLabel;
    document.getElementById("opt-theme-dark").textContent = dict.themeDark;
    document.getElementById("opt-theme-light").textContent = dict.themeLight;
    document.getElementById("lbl-settings-apikey").textContent = dict.apiKeyLabel;
    document.getElementById("lbl-settings-apikey-help").textContent = dict.apiKeyHelp;
    DOM.settingsApiKeyInput.placeholder = dict.apiKeyPlaceholder;
    DOM.btnSaveSettings.textContent = dict.saveSettings;
    document.getElementById("txt-settings-saved-msg").textContent = dict.settingsSavedMsg;

    // Aadhaar Verification translations
    const txtAadhaarHeader = document.getElementById("txt-aadhaar-header");
    if (txtAadhaarHeader) txtAadhaarHeader.textContent = dict.aadhaarHeader;
    const txtAadhaarSubtitle = document.getElementById("txt-aadhaar-subtitle");
    if (txtAadhaarSubtitle) txtAadhaarSubtitle.textContent = dict.aadhaarSubtitle;
    const lblAadhaarInput = document.getElementById("lbl-aadhaar-input");
    if (lblAadhaarInput) lblAadhaarInput.textContent = dict.aadhaarInputLabel;
    if (DOM.aadhaarNumInput) DOM.aadhaarNumInput.placeholder = dict.aadhaarPlaceholder;
    const lblAadhaarUpload = document.getElementById("lbl-aadhaar-upload");
    if (lblAadhaarUpload) lblAadhaarUpload.textContent = dict.aadhaarUploadLabel;
    const txtAadhaarUploadHelp = document.getElementById("txt-aadhaar-upload-help");
    if (txtAadhaarUploadHelp) txtAadhaarUploadHelp.textContent = dict.aadhaarUploadHelp;
    if (DOM.btnVerifyAadhaar) DOM.btnVerifyAadhaar.textContent = dict.aadhaarVerifyBtn;
    if (DOM.btnDemoAadhaar) DOM.btnDemoAadhaar.textContent = dict.aadhaarDemoBtn;
    if (DOM.btnAutofillWizard) DOM.btnAutofillWizard.textContent = dict.aadhaarVerifyAutofillBtn;
    
    // Global Scheme search btn & search input placeholder
    const txtGlobalSearchBtn = document.getElementById("txt-global-search-btn");
    if (txtGlobalSearchBtn) txtGlobalSearchBtn.textContent = dict.globalSearchBtn;
    if (DOM.schemeSearchInput) DOM.schemeSearchInput.placeholder = dict.globalSearchPlaceholder;

    // Refresh dynamically populated components that contain translated items
    renderSchemesList();
    renderComplaintsTracker();
  }

  // Render stats counters
  function renderStats() {
    const activeCount = state.complaints.filter(c => c.status !== "resolved").length;
    DOM.statActive.textContent = activeCount;
    DOM.statResolved.textContent = state.complaints.filter(c => c.status === "resolved").length;

    // Local eligibility counter based on standard user profile (e.g. Income under $60,000, age 30)
    let eligibleCount = 0;
    SCHEMES_DATA.forEach(scheme => {
      if (30 >= scheme.minAge && 30 <= scheme.maxAge && 35000 <= scheme.maxIncome) {
        eligibleCount++;
      }
    });
    DOM.statEligible.textContent = eligibleCount;
  }

  // Render chat history
  function renderChatMessages() {
    const defaultWelcome = UI_TRANSLATIONS[state.currentLanguage].chatWelcomeMsg;
    
    DOM.chatMessagesBox.innerHTML = state.chatHistory.map(msg => {
      const isBot = msg.sender === "bot";
      const displayBubble = msg.text === "welcome" ? defaultWelcome : formatMarkdown(msg.text);
      const senderClass = isBot ? "bot" : "user";
      const icon = isBot ? "bot" : "user";
      
      return `
        <div class="msg ${senderClass}">
          <div class="msg-avatar">
            <i data-lucide="${icon}"></i>
          </div>
          <div class="msg-bubble">
            ${displayBubble}
            <span class="msg-time">${msg.time}</span>
          </div>
        </div>
      `;
    }).join("");

    lucide.createIcons();
    DOM.chatMessagesBox.scrollTop = DOM.chatMessagesBox.scrollHeight;
  }

  // Handle chat submission
  async function triggerChatSubmission() {
    const text = DOM.chatTextInput.value.trim();
    if (!text) return;

    // Add user message
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    state.chatHistory.push({ sender: "user", text: text, time: timeStr });
    
    DOM.chatTextInput.value = "";
    DOM.chatTextInput.style.height = "auto";
    DOM.chatSendTrigger.disabled = true;
    renderChatMessages();

    // Add thinking placeholder
    const typingId = "msg-typing-placeholder";
    const typingHtml = `
      <div class="msg bot" id="${typingId}">
        <div class="msg-avatar">
          <i data-lucide="bot"></i>
        </div>
        <div class="msg-bubble">
          <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    `;
    
    // Style for typing-indicator spans
    const style = document.createElement('style');
    style.id = 'typing-indicator-styles';
    style.innerHTML = `
      .typing-indicator { display: flex; gap: 4px; padding: 6px 12px; }
      .typing-indicator span { width: 8px; height: 8px; border-radius: 50%; background-color: var(--text-muted); animation: bounce 1.2s infinite ease-in-out; }
      .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
      .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
      @keyframes bounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1.1); opacity: 1; } }
    `;
    if (!document.getElementById('typing-indicator-styles')) {
      document.head.appendChild(style);
    }

    DOM.chatMessagesBox.insertAdjacentHTML('beforeend', typingHtml);
    lucide.createIcons();
    DOM.chatMessagesBox.scrollTop = DOM.chatMessagesBox.scrollHeight;

    try {
      const response = await ai.ask(text, "You are Civic AI Companion. Keep replies polite, structured, and informative. Always match the user's interface language.", state.currentLanguage);
      
      // Remove typing placeholder
      const placeholder = document.getElementById(typingId);
      if (placeholder) placeholder.remove();

      state.chatHistory.push({ sender: "bot", text: response, time: timeStr });
      renderChatMessages();
    } catch (err) {
      const placeholder = document.getElementById(typingId);
      if (placeholder) placeholder.remove();
      
      state.chatHistory.push({ sender: "bot", text: `⚠️ Error: ${err.message}`, time: timeStr });
      renderChatMessages();
    }
  }

  // Render list of active complaints in tracker tab
  function renderComplaintsTracker() {
    const labels = UI_TRANSLATIONS[state.currentLanguage];
    if (!labels) return;

    if (state.complaints.length === 0) {
      DOM.complaintsTrackerList.innerHTML = `<p style="text-align:center; padding: 24px; color: var(--text-muted);">No reports found.</p>`;
      return;
    }

    DOM.complaintsTrackerList.innerHTML = state.complaints.map(item => {
      const deptName = CIVIC_DEPARTMENTS[item.category]?.[state.currentLanguage] || item.category;
      
      // Compute status indicator translations
      let statusClass = "submitted";
      let statusText = labels.statusSubmitted;
      if (item.status === "review") { statusClass = "review"; statusText = labels.statusReview; }
      if (item.status === "assigned") { statusClass = "active"; statusText = labels.statusAssigned; }
      if (item.status === "resolved") { statusClass = "resolved"; statusText = labels.statusResolved; }

      // Build timeline list steps
      const steps = ["submitted", "review", "assigned", "resolved"];
      const stepLabels = [labels.statusSubmitted, labels.statusReview, labels.statusAssigned, labels.statusResolved];
      
      const timelineHtml = steps.map((step, idx) => {
        let stepClass = "";
        const currentIdx = steps.indexOf(item.status);
        if (currentIdx >= idx) {
          stepClass = "completed";
          if (currentIdx === idx && item.status !== "resolved") {
            stepClass = "active";
          }
        }
        return `
          <div class="timeline-step ${stepClass}">
            <div class="step-dot"></div>
            <span class="step-name">${stepLabels[idx]}</span>
          </div>
        `;
      }).join("");

      return `
        <div class="tracker-item">
          <div class="tracker-item-summary">
            <div class="tracker-main-info">
              <span class="tracker-badge ${item.category}">${item.category.toUpperCase()}</span>
              <h4>${item.title}</h4>
              <p class="tracker-meta">${deptName}</p>
              <p class="tracker-meta">Ref: #${item.id} • ${labels.statusSubmitted}: ${item.date}</p>
            </div>
            <span class="status-indicator ${statusClass}">${statusText}</span>
          </div>
          <p class="tracker-meta" style="margin: -8px 0 12px 0; font-size: 0.82rem; line-height: 1.4; color: var(--text-secondary);">${item.description}</p>
          <div class="tracker-timeline">
            ${timelineHtml}
          </div>
        </div>
      `;
    }).join("");
  }

  // Render government schemes directory list
  function renderSchemesList() {
    const query = DOM.schemeSearchInput.value.toLowerCase().trim();
    const activeCategoryBtn = document.querySelector("#filters-buttons-container .filter-btn.active");
    const categoryFilter = activeCategoryBtn ? activeCategoryBtn.getAttribute("data-target") || activeCategoryBtn.getAttribute("data-category") : "all";
    
    const lang = state.currentLanguage;
    const labels = UI_TRANSLATIONS[lang];

    let filtered = SCHEMES_DATA;

    // Category filter
    if (categoryFilter && categoryFilter !== "all") {
      filtered = filtered.filter(s => s.category === categoryFilter);
    }

    // Text search query filter
    if (query) {
      filtered = filtered.filter(s => {
        const titleText = (s.title[lang] || s.title.en).toLowerCase();
        const briefText = (s.brief[lang] || s.brief.en).toLowerCase();
        const deptText = (s.department[lang] || s.department.en).toLowerCase();
        return titleText.includes(query) || briefText.includes(query) || deptText.includes(query);
      });
    }

    if (filtered.length === 0) {
      DOM.schemesListContainer.innerHTML = `<p style="text-align:center; padding: 32px; color: var(--text-secondary);">${labels.eligibleNone}</p>`;
      return;
    }

    DOM.schemesListContainer.innerHTML = filtered.map(scheme => {
      const title = scheme.title[lang] || scheme.title.en;
      const brief = scheme.brief[lang] || scheme.brief.en;
      const dept = scheme.department[lang] || scheme.department.en;
      const docs = scheme.requiredDocs[lang] || scheme.requiredDocs.en;

      const docsHtml = docs.map(doc => `
        <div class="scheme-doc-li">
          <i data-lucide="check-square-2"></i>
          <span>${doc}</span>
        </div>
      `).join("");

      return `
        <div class="scheme-card card">
          <div class="scheme-card-header">
            <div>
              <span class="scheme-dept-tag">${dept}</span>
              <h3>${title}</h3>
            </div>
            <span class="scheme-tag ${scheme.category}">${scheme.category.toUpperCase()}</span>
          </div>
          <p>${brief}</p>
          <div class="scheme-card-footer">
            <h4 class="scheme-footer-title">${labels.requiredDocs}</h4>
            <div class="scheme-docs-checklist">
              ${docsHtml}
            </div>
          </div>
        </div>
      `;
    }).join("");

    lucide.createIcons();
  }

  // Handle local wizard eligibility checking logic
  function evaluateEligibility(age, income, occupation) {
    const lang = state.currentLanguage;
    const labels = UI_TRANSLATIONS[lang];
    
    // Filter matching programs
    const matches = SCHEMES_DATA.filter(scheme => {
      const ageMatch = age >= scheme.minAge && age <= scheme.maxAge;
      const incomeMatch = income <= scheme.maxIncome;
      const occMatch = scheme.allowedOccupations.includes(occupation);
      return ageMatch && incomeMatch && occMatch;
    });

    if (matches.length === 0) {
      DOM.wizardSchemesList.innerHTML = `
        <div style="font-size:0.85rem; color:var(--text-secondary); text-align:center; padding:12px;">
          ${labels.eligibleNone}
        </div>
      `;
      DOM.wizardDocsSection.style.display = "none";
      DOM.wizardResultsBox.style.display = "block";
      return;
    }

    // Render eligible programs list
    DOM.wizardSchemesList.innerHTML = matches.map(scheme => {
      const title = scheme.title[lang] || scheme.title.en;
      const deptName = scheme.department[lang] || scheme.department.en;
      return `
        <div class="wizard-eligible-item">
          <div>
            <h5>${title}</h5>
            <span>${deptName}</span>
          </div>
          <i data-lucide="award" style="color:var(--accent-teal); width:18px; height:18px;"></i>
        </div>
      `;
    }).join("");

    // Combine checklist items uniquely
    const allDocs = new Set();
    matches.forEach(scheme => {
      const docsList = scheme.requiredDocs[lang] || scheme.requiredDocs.en;
      docsList.forEach(d => allDocs.add(d));
    });

    DOM.wizardDocsChecklist.innerHTML = Array.from(allDocs).map((doc, idx) => `
      <li>
        <input type="checkbox" id="chk-wizard-doc-${idx}">
        <label for="chk-wizard-doc-${idx}">${doc}</label>
      </li>
    `).join("");

    DOM.wizardDocsSection.style.display = "block";
    DOM.wizardResultsBox.style.display = "block";
    
    lucide.createIcons();
    DOM.wizardResultsBox.scrollIntoView({ behavior: 'smooth' });
  }

  // Simple Helper to format markdown tags locally
  function formatMarkdown(text) {
    if (!text) return "";
    
    let html = text;
    
    // Replace warning blocks or callouts if any
    html = html.replace(/>\s*\[!IMPORTANT\]\s*\n?/gi, '<strong>⚠️ IMPORTANT:</strong> ');
    html = html.replace(/>\s*\[!WARNING\]\s*\n?/gi, '<strong>⚠️ WARNING:</strong> ');
    
    // Headings
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    
    // Bold/Strong
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Unordered lists
    // Note: very basic replacements, splits and matches lines starting with - or *
    const lines = html.split('\n');
    let inList = false;
    
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const content = line.substring(2);
        if (!inList) {
          lines[i] = '<ul><li>' + content + '</li>';
          inList = true;
        } else {
          lines[i] = '<li>' + content + '</li>';
        }
      } else {
        if (inList) {
          lines[i-1] = lines[i-1] + '</ul>';
          inList = false;
        }
      }
    }
    if (inList) {
      lines[lines.length-1] = lines[lines.length-1] + '</ul>';
    }
    
    html = lines.join('\n');
    
    // Line breaks
    html = html.replace(/\n/g, '<br>');
    
    return html;
  }

  // Verhoeff checksum algorithm arrays
  const verhoeffD = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
    [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
    [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
    [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
    [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
    [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
    [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
    [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
  ];

  const verhoeffP = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
    [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
    [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
    [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
    [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
    [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
    [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
  ];

  // Mathematical checksum check
  function validateAadhaarChecksum(str) {
    const clean = str.replace(/\s+/g, "");
    if (!/^\d{12}$/.test(clean)) return false;
    
    let c = 0;
    const myArray = clean.split("").map(Number).reverse();
    
    for (let i = 0; i < myArray.length; i++) {
      c = verhoeffD[c][verhoeffP[i % 8][myArray[i]]];
    }
    
    return c === 0;
  }

  // Display Aadhaar OCR results metadata card
  function showAadhaarOCRResults(data) {
    DOM.ocrValName.textContent = data.name;
    
    let age = 30;
    if (data.dob) {
      const year = parseInt(data.dob.split("/")[2]);
      if (!isNaN(year)) {
        age = new Date().getFullYear() - year;
      }
    }
    DOM.ocrValAge.textContent = age;
    DOM.ocrValGender.textContent = data.gender;
    DOM.ocrValGender.setAttribute("data-occupation", data.occupation || "employed");
    DOM.ocrValNumber.textContent = data.aadhaar_number;
    
    DOM.aadhaarOcrResults.style.display = "block";
    DOM.btnAutofillWizard.style.display = "block";
  }

  // Render search results from Global Scheme AI Explorer
  function renderGlobalSchemesResults(schemes) {
    const lang = state.currentLanguage;
    const labels = UI_TRANSLATIONS[lang];
    
    if (schemes.length === 0) {
      DOM.schemesListContainer.innerHTML = `<p style="text-align:center; padding: 32px; color: var(--text-secondary);">${labels.eligibleNone}</p>`;
      return;
    }

    DOM.schemesListContainer.innerHTML = schemes.map(scheme => {
      const docs = scheme.requiredDocs || [];
      const docsHtml = docs.map(doc => `
        <div class="scheme-doc-li">
          <i data-lucide="check-square-2"></i>
          <span>${doc}</span>
        </div>
      `).join("");

      const statusClass = scheme.status.toLowerCase().includes("upcoming") || 
                           scheme.status.toLowerCase().includes("proposed") ? "upcoming" : "global";
      
      const statusLabel = scheme.status;

      return `
        <div class="scheme-card card" style="border: 1px solid rgba(139, 92, 246, 0.2); box-shadow: 0 4px 20px rgba(139, 92, 246, 0.05);">
          <div class="scheme-card-header">
            <div>
              <span class="scheme-dept-tag">${labels.globalSearchCountry}: ${scheme.country}</span>
              <h3>${scheme.title}</h3>
            </div>
            <span class="scheme-tag ${statusClass}">${statusLabel.toUpperCase()}</span>
          </div>
          <p>${scheme.brief}</p>
          <div class="scheme-card-footer">
            <h4 class="scheme-footer-title">${labels.requiredDocs}</h4>
            <div class="scheme-docs-checklist">
              ${docsHtml}
            </div>
          </div>
        </div>
      `;
    }).join("");

    lucide.createIcons();
  }

  // Run Startup
  init();
});
