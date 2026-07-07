// CivicEase AI - Shared Data and Translations Database

const UI_TRANSLATIONS = {
  en: {
    appName: "CivicEase AI",
    companionName: "Civic AI Companion",
    companionSubtitle: "Online • Government Assistant",
    
    // Sidebar
    navDashboard: "Dashboard",
    navCompanion: "AI Companion",
    navGrievances: "Report & Track Issues",
    navSchemes: "Schemes & Services",
    navSettings: "Settings & Profile",

    // Dashboard
    dashWelcome: "Welcome back, Citizen",
    dashSubtitle: "Access simplified government resources, get AI assistance, and file local issues.",
    dashStatActiveComplaints: "Active Reports",
    dashStatResolvedComplaints: "Issues Resolved",
    dashStatCitizenScore: "Welfare Schemes Eligible",
    dashRecentNews: "Recent Policy Highlights (Simplified)",
    dashRecentNewsSubtitle: "Complex bills and guidelines simplified by CivicEase AI.",
    newsItem1Title: "National Health Security Expansion Act 2026",
    newsItem1Desc: "Expands premium coverage for families with annual incomes under $60,000. Reduces co-pays by 25% for senior citizens.",
    newsItem2Title: "Green Energy Home Subsidy Program",
    newsItem2Desc: "Citizens can receive up to 40% rebate on installation of solar panels or smart heat pumps. Open for applications until Dec 2026.",
    newsItem3Title: "Unified Business Startup License Portal",
    newsItem3Desc: "Consolidates municipal, state, and environmental licenses into a single digital application. Average approval time reduced to 7 days.",
    quickActions: "Quick Actions",
    actionChat: "Chat with AI Companion",
    actionReport: "Report Street/Water Issue",
    actionCheckEligibility: "Check Scheme Eligibility",

    // Chat
    chatInputPlaceholder: "Ask me anything about public services, document requirements, or policies...",
    chatSend: "Send",
    chatWelcomeMsg: "Hello! I am your Civic AI Companion. I can help simplify policy documents, recommend welfare schemes, guide you through application requirements, or help draft public complaints. What can I do for you today?",
    chatRealTimeActive: "Connected to Gemini API (Live)",
    chatMockActive: "Running offline assistant (Gemini Mode)",
    
    // Grievance Portal
    grievanceTitle: "Report a Public Grievance",
    grievanceSubtitle: "File an issue in your neighborhood. Our AI will categorize it, assign the correct department, and draft your official letter.",
    formIssueTitle: "Issue Title",
    formIssueTitlePl: "e.g., Deep Pothole on Maple Street",
    formCategory: "Category",
    formCategorySelect: "Select Category",
    formDesc: "Description",
    formDescPl: "Describe the issue in detail. State exact location, length of time, and community impact.",
    formLocation: "Location / Landmark",
    formLocationPl: "e.g., Near Main Market Crossroad",
    formFile: "Upload Photo (Optional)",
    formSubmit: "Submit Grievance Report",
    
    trackerTitle: "Your Grievance Tracker",
    trackerSubtitle: "Monitor the real-time resolution status of your submitted complaints.",
    statusSubmitted: "Submitted",
    statusReview: "Under Review",
    statusAssigned: "Department Dispatched",
    statusResolved: "Resolved",
    tabForm: "New Report",
    tabTracker: "Active Tracker",
    grievanceAILetterTitle: "AI-Drafted Grievance Letter",
    grievanceAILetterDesc: "Copy and send this formal request to your municipal councilor or department head:",
    copyBtn: "Copy Letter",
    copiedAlert: "Letter copied to clipboard!",
    
    // Schemes
    schemesHeader: "Government Schemes & Services",
    schemesSubtitle: "Find schemes tailored to your profile. Simplify complex policy documents instantly.",
    searchPlaceholder: "Search schemes (e.g., health, pension, solar)...",
    filterAll: "All Schemes",
    filterStudent: "Students",
    filterSenior: "Senior Citizens",
    filterBusiness: "Business Owners",
    filterFarmer: "Farmers",
    
    schemeSimplifierHeader: "AI Policy Simplifier",
    schemeSimplifierSubtitle: "Paste a complex policy paragraph, legal term, or official update to get a simplified explanation.",
    simplifierPlaceholder: "Paste complex text here (e.g., 'Pursuant to Section 4-B of the Welfare Provision Act of 2026, applicants seeking subventions under subsection C must submit validated income receipts...')",
    simplifierBtn: "Simplify Text with AI",
    simplifierResultTitle: "Simplified Policy Breakdown",
    
    eligibilityWizardHeader: "Check Service & Scheme Eligibility",
    eligibilityWizardSubtitle: "Enter details below to see which public programs you qualify for and view document checklists.",
    ageLabel: "Your Age",
    incomeLabel: "Annual Family Income ($)",
    occupationLabel: "Occupation",
    occupationPl: "Select occupation...",
    occStudent: "Student",
    occSenior: "Retired / Senior",
    occFarmer: "Farmer / Agriculturalist",
    occBusiness: "Business Owner / Self-Employed",
    occEmployed: "Salaried Employee",
    occUnemployed: "Unemployed",
    checkBtn: "Analyze Eligibility & Documents",
    eligibleTitle: "Recommended Programs & Checklist",
    eligibleNone: "No matching programs found. Adjust your filters or ask the AI Companion for guidance.",
    requiredDocs: "Required Document Checklist",

    // Settings
    settingsTitle: "Settings & System Configurations",
    settingsSubtitle: "Configure your language, themes, and Gemini API keys for live AI integration.",
    languageLabel: "Preferred Interface Language",
    themeLabel: "Color Theme Mode",
    themeDark: "Glass Dark Mode",
    themeLight: "Glass Light Mode",
    apiKeyLabel: "Gemini API Key (Optional)",
    apiKeyHelp: "Enter your Gemini API key from Google AI Studio. This allows the AI Companion and Policy Simplifier to make real-time, smart calls directly from your browser. Keys are saved locally on your device.",
    apiKeyPlaceholder: "AIzaSy...",
    saveSettings: "Save Configurations",
    settingsSavedMsg: "Configurations updated successfully!",
    
    // Aadhaar Verification translations
    aadhaarHeader: "Aadhaar Card Verification & Autofill",
    aadhaarSubtitle: "Verify your Aadhaar card using advanced Verhoeff check and OCR details extraction.",
    aadhaarInputLabel: "Enter 12-Digit Aadhaar Number",
    aadhaarPlaceholder: "e.g., 1234 5678 9012",
    aadhaarUploadLabel: "Upload Aadhaar Image (OCR Extraction)",
    aadhaarUploadHelp: "Drag & drop Aadhaar scan or click to upload. Autofills your name, age, and details.",
    aadhaarVerifyBtn: "Verify Aadhaar Details",
    aadhaarDemoBtn: "Load Demo Card (Mock OCR)",
    aadhaarVerifiedSuccess: "Aadhaar Verified Successfully! Details autofilled.",
    aadhaarInvalidErr: "Checksum verification failed! Invalid Aadhaar number.",
    aadhaarOcrProcessing: "Processing Aadhaar Document (AI OCR)...",
    aadhaarOcrError: "Failed to extract data from image. Try manually typing.",
    aadhaarVerifyAutofillBtn: "Autofill Eligibility Form",
    aadhaarStatusVerified: "Aadhaar Verified",
    
    // Global Scheme Search translations
    globalSearchBtn: "Search Global & Future Schemes (AI)",
    globalSearchPlaceholder: "e.g., PM-Kisan, NHS, Green energy tax credit 2027...",
    globalSearchTitle: "Global & Upcoming AI Schemes Explorer",
    globalSearchRunning: "Searching global databases and predicting upcoming schemes...",
    globalSearchCountry: "Country",
    globalSearchStatus: "Status",
  },
  hi: {
    appName: "नागरिकसेवा AI",
    companionName: "नागरिक AI सहायक",
    companionSubtitle: "ऑनलाइन • सरकारी सहायक",
    
    navDashboard: "डैशबोर्ड",
    navCompanion: "AI सहायक",
    navGrievances: "शिकायत दर्ज करें",
    navSchemes: "योजनाएं और सेवाएं",
    navSettings: "सेटिंग्स",

    dashWelcome: "स्वागत है, प्रिय नागरिक",
    dashSubtitle: "सरलीकृत सरकारी संसाधनों तक पहुँचें, AI सहायता प्राप्त करें, और स्थानीय शिकायतें दर्ज करें।",
    dashStatActiveComplaints: "सक्रिय शिकायतें",
    dashStatResolvedComplaints: "हल की गई समस्याएं",
    dashStatCitizenScore: "योग्य योजनाएं",
    dashRecentNews: "नवीनतम नीति हाइलाइट्स (सरलीकृत)",
    dashRecentNewsSubtitle: "नागरिकसेवा AI द्वारा जटिल विधेयकों और दिशानिर्देशों को सरल बनाया गया।",
    newsItem1Title: "राष्ट्रीय स्वास्थ्य सुरक्षा विस्तार अधिनियम 2026",
    newsItem1Desc: "$60,000 से कम वार्षिक आय वाले परिवारों के लिए प्रीमियम कवरेज का विस्तार। वरिष्ठ नागरिकों के लिए सह-भुगतान में 25% की कमी।",
    newsItem2Title: "हरित ऊर्जा गृह अनुदान कार्यक्रम",
    newsItem2Desc: "नागरिकों को सौर पैनल या स्मार्ट हीट पंप लगाने पर 40% तक की छूट मिल सकती है। दिसंबर 2026 तक आवेदन खुले हैं।",
    newsItem3Title: "एकीकृत व्यवसाय स्टार्टअप लाइसेंस पोर्टल",
    newsItem3Desc: "नगरपालिका, राज्य और पर्यावरण लाइसेंसों को एक ही डिजिटल आवेदन में एकीकृत करता है। औसत अनुमोदन समय घटकर 7 दिन रह गया।",
    quickActions: "त्वरित कार्रवाई",
    actionChat: "AI सहायक से बात करें",
    actionReport: "सड़क/पानी की समस्या दर्ज करें",
    actionCheckEligibility: "योजना पात्रता जांचें",

    chatInputPlaceholder: "लोक सेवाओं, दस्तावेज़ आवश्यकताओं या नीतियों के बारे में कुछ भी पूछें...",
    chatSend: "भेजें",
    chatWelcomeMsg: "नमस्ते! मैं आपका नागरिक AI सहायक हूँ। मैं नीतिगत दस्तावेज़ों को सरल बनाने, कल्याणकारी योजनाओं की सिफारिश करने, आवेदन आवश्यकताओं में आपका मार्गदर्शन करने या सार्वजनिक शिकायतें तैयार करने में मदद कर सकता हूँ। आज मैं आपके लिए क्या कर सकता हूँ?",
    chatRealTimeActive: "Gemini API से जुड़े हैं (लाइव)",
    chatMockActive: "ऑफ़लाइन सहायक सक्रिय (Gemini मोड)",
    
    grievanceTitle: "सार्वजनिक शिकायत दर्ज करें",
    grievanceSubtitle: "अपने पड़ोस की किसी समस्या को दर्ज करें। हमारा AI इसे वर्गीकृत करेगा, सही विभाग को सौंपेगा, और आपका आधिकारिक पत्र तैयार करेगा।",
    formIssueTitle: "समस्या का शीर्षक",
    formIssueTitlePl: "जैसे, मेन स्ट्रीट पर गहरा गड्ढा",
    formCategory: "श्रेणी",
    formCategorySelect: "श्रेणी चुनें",
    formDesc: "विवरण",
    formDescPl: "समस्या का विस्तार से वर्णन करें। सटीक स्थान, समय अवधि और समुदाय पर प्रभाव का उल्लेख करें।",
    formLocation: "स्थान / लैंडमार्क",
    formLocationPl: "जैसे, मुख्य बाजार चौराहे के पास",
    formFile: "फ़ोटो अपलोड करें (वैकल्पिक)",
    formSubmit: "शिकायत दर्ज करें",
    
    trackerTitle: "शिकायत ट्रैकर",
    trackerSubtitle: "अपनी दर्ज की गई शिकायतों की वास्तविक समय स्थिति की निगरानी करें।",
    statusSubmitted: "जमा की गई",
    statusReview: "समीक्षा के अधीन",
    statusAssigned: "विभाग को प्रेषित",
    statusResolved: "समाधान हो गया",
    tabForm: "नई रिपोर्ट",
    tabTracker: "सक्रिय ट्रैकर",
    grievanceAILetterTitle: "AI द्वारा तैयार शिकायत पत्र",
    grievanceAILetterDesc: "इसे कॉपी करें और अपने नगरपालिका पार्षद या विभाग प्रमुख को भेजें:",
    copyBtn: "पत्र कॉपी करें",
    copiedAlert: "पत्र क्लिपबोर्ड पर कॉपी हो गया!",
    
    schemesHeader: "सरकारी योजनाएं और सेवाएं",
    schemesSubtitle: "अपनी प्रोफाइल के अनुसार योजनाएं ढूंढें। जटिल सरकारी दस्तावेजों को तुरंत सरल बनाएं।",
    searchPlaceholder: "योजनाएं खोजें (जैसे स्वास्थ्य, पेंशन, सोलर)...",
    filterAll: "सभी योजनाएं",
    filterStudent: "छात्र",
    filterSenior: "वरिष्ठ नागरिक",
    filterBusiness: "व्यवसायी",
    filterFarmer: "किसान",
    
    schemeSimplifierHeader: "AI नीति सरलीकरण",
    schemeSimplifierSubtitle: "एक जटिल नीति पैराग्राफ, कानूनी शब्द, या आधिकारिक अपडेट को सरल भाषा में समझने के लिए यहां पेस्ट करें।",
    simplifierPlaceholder: "जटिल पाठ यहाँ पेस्ट करें (जैसे 'कल्याण प्रावधान अधिनियम 2026 की धारा 4-B के अनुसार, उपधारा C के तहत सहायता चाहने वाले आवेदकों को सत्यापित आय रसीदें जमा करनी होंगी...')",
    simplifierBtn: "AI द्वारा सरल बनाएं",
    simplifierResultTitle: "सरलीकृत नीति विवरण",
    
    eligibilityWizardHeader: "सेवा और योजना पात्रता जांचें",
    eligibilityWizardSubtitle: "यह देखने के लिए नीचे विवरण दर्ज करें कि आप किन सार्वजनिक कार्यक्रमों के लिए पात्र हैं और आवश्यक दस्तावेज़ों की सूची देखें।",
    ageLabel: "आपकी उम्र",
    incomeLabel: "वार्षिक पारिवारिक आय ($)",
    occupationLabel: "व्यवसाय",
    occupationPl: "व्यवसाय चुनें...",
    occStudent: "छात्र",
    occSenior: "सेवानिवृत्त / वरिष्ठ",
    occFarmer: "किसान / कृषक",
    occBusiness: "व्यवसाय मालिक / स्व-नियोजित",
    occEmployed: "वेतनभोगी कर्मचारी",
    occUnemployed: "बेरोजगार",
    checkBtn: "पात्रता और दस्तावेज़ विश्लेषण",
    eligibleTitle: "अनुशंसित कार्यक्रम और दस्तावेज़",
    eligibleNone: "कोई मिलान योजना नहीं मिली। कृपया अपने फ़िल्टर बदलें या AI सहायक से सलाह लें।",
    requiredDocs: "आवश्यक दस्तावेज़ चेकलिस्ट",

    settingsTitle: "सिस्टम सेटिंग्स",
    settingsSubtitle: "लाइव AI एकीकरण के लिए अपनी भाषा, थीम और Gemini API कुंजी सेट करें।",
    languageLabel: "पसंदीदा इंटरफ़ेस भाषा",
    themeLabel: "रंग थीम मोड",
    themeDark: "ग्लॉस डार्क मोड",
    themeLight: "ग्लॉस लाइट मोड",
    apiKeyLabel: "Gemini API कुंजी (वैकल्पिक)",
    apiKeyHelp: "Google AI Studio से अपनी Gemini API कुंजी दर्ज करें। यह AI सहायक और नीति सरलीकरण को आपके ब्राउज़र से सीधे स्मार्ट लाइव कॉल करने की अनुमति देता है। कुंजियां आपके डिवाइस पर सुरक्षित रहती हैं।",
    apiKeyPlaceholder: "AIzaSy...",
    saveSettings: "सेटिंग्स सहेजें",
    settingsSavedMsg: "सेटिंग्स सफलतापूर्वक अपडेट की गईं!",
    
    // Aadhaar Verification translations
    aadhaarHeader: "आधार कार्ड सत्यापन और ऑटो-फिल",
    aadhaarSubtitle: "सत्यापन के लिए 12-अंकीय संख्या दर्ज करें या छवि अपलोड करें।",
    aadhaarInputLabel: "12-अंकीय आधार संख्या दर्ज करें",
    aadhaarPlaceholder: "जैसे, 1234 5678 9012",
    aadhaarUploadLabel: "आधार छवि अपलोड करें (OCR निष्कर्षण)",
    aadhaarUploadHelp: "नाम, आयु और विवरण ऑटो-फिल करने के लिए छवि अपलोड करें।",
    aadhaarVerifyBtn: "आधार विवरण सत्यापित करें",
    aadhaarDemoBtn: "डेमो कार्ड लोड करें (मॉक OCR)",
    aadhaarVerifiedSuccess: "आधार सफलतापूर्वक सत्यापित! विवरण ऑटो-फिल कर दिया गया है।",
    aadhaarInvalidErr: "चेकसम सत्यापन विफल! अमान्य आधार संख्या।",
    aadhaarOcrProcessing: "आधार दस्तावेज़ संसाधित किया जा रहा है...",
    aadhaarOcrError: "छवि से डेटा निकालने में विफल। कृपया मैन्युअल रूप से टाइप करें।",
    aadhaarVerifyAutofillBtn: "पात्रता फ़ॉर्म भरें",
    aadhaarStatusVerified: "आधार सत्यापित",
    
    // Global Scheme Search translations
    globalSearchBtn: "वैश्विक और भविष्य की योजनाएं खोजें (AI)",
    globalSearchPlaceholder: "जैसे, पीएम-किसान, एनएचएस, भविष्य की हरित ऊर्जा सब्सिडी 2027...",
    globalSearchTitle: "वैश्विक और आगामी AI योजना खोजकर्ता",
    globalSearchRunning: "वैश्विक डेटाबेस खोज और आगामी योजनाओं की भविष्यवाणी जारी है...",
    globalSearchCountry: "देश",
    globalSearchStatus: "स्थिति",
  },
  es: {
    appName: "CivicEase AI",
    companionName: "Acompañante Cívico AI",
    companionSubtitle: "En línea • Asistente de Gobierno",
    
    navDashboard: "Tablero",
    navCompanion: "Acompañante AI",
    navGrievances: "Reportar Problemas",
    navSchemes: "Planes y Servicios",
    navSettings: "Ajustes",

    dashWelcome: "Bienvenido de nuevo, Ciudadano",
    dashSubtitle: "Acceda a recursos gubernamentales simplificados, obtenga asistencia de IA y reporte quejas locales.",
    dashStatActiveComplaints: "Reportes Activos",
    dashStatResolvedComplaints: "Casos Resueltos",
    dashStatCitizenScore: "Programas Elegibles",
    dashRecentNews: "Últimas Políticas (Simplificadas)",
    dashRecentNewsSubtitle: "Leyes y regulaciones complejas desglosadas por CivicEase AI.",
    newsItem1Title: "Ley de Expansión de la Seguridad de Salud Nacional 2026",
    newsItem1Desc: "Amplía la cobertura de primas para familias con ingresos anuales inferiores a $60,000. Reduce copagos un 25% para adultos mayores.",
    newsItem2Title: "Programa de Subsidio para Hogares con Energía Verde",
    newsItem2Desc: "Los ciudadanos pueden recibir hasta un 40% de reembolso por la instalación de paneles solares. Convocatoria abierta hasta dic 2026.",
    newsItem3Title: "Portal Unificado de Licencias para Startups",
    newsItem3Desc: "Consolida las licencias municipales, estatales y ambientales en una sola solicitud digital. Tiempo promedio de aprobación reducido a 7 días.",
    quickActions: "Acciones Rápidas",
    actionChat: "Chat con Asistente de IA",
    actionReport: "Reportar Bache / Fuga de Agua",
    actionCheckEligibility: "Verificar Elegibilidad de Programas",

    chatInputPlaceholder: "Pregúntame sobre servicios públicos, requisitos de documentos o políticas...",
    chatSend: "Enviar",
    chatWelcomeMsg: "¡Hola! Soy tu Acompañante Cívico con IA. Puedo ayudarte a simplificar documentos legales, recomendarte programas sociales, guiarte en requisitos de trámites o redactar cartas de quejas. ¿En qué te ayudo hoy?",
    chatRealTimeActive: "Conectado a Gemini API (En Vivo)",
    chatMockActive: "Asistente sin conexión activo (Modo Gemini)",
    
    grievanceTitle: "Reportar una Queja Pública",
    grievanceSubtitle: "Reporta un problema en tu vecindario. Nuestra IA lo clasificará, asignará el departamento correcto y redactará tu carta oficial.",
    formIssueTitle: "Título del Problema",
    formIssueTitlePl: "ej. Bache Profundo en la Calle Olmos",
    formCategory: "Categoría",
    formCategorySelect: "Seleccione Categoría",
    formDesc: "Descripción",
    formDescPl: "Describe el problema en detalle. Indica ubicación exacta, duración e impacto comunitario.",
    formLocation: "Ubicación / Referencia",
    formLocationPl: "ej. Cerca del cruce del mercado principal",
    formFile: "Subir Foto (Opcional)",
    formSubmit: "Enviar Reporte de Queja",
    
    trackerTitle: "Rastreador de Quejas",
    trackerSubtitle: "Monitorea en tiempo real el estado de resolución de tus quejas enviadas.",
    statusSubmitted: "Enviado",
    statusReview: "En Revisión",
    statusAssigned: "Despachado a Depto",
    statusResolved: "Resuelto",
    tabForm: "Nuevo Reporte",
    tabTracker: "Rastreador Activo",
    grievanceAILetterTitle: "Carta de Queja Redactada por IA",
    grievanceAILetterDesc: "Copia y envía esta solicitud formal a tu concejal municipal o jefe de departamento:",
    copyBtn: "Copiar Carta",
    copiedAlert: "¡Carta copiada al portapapeles!",
    
    schemesHeader: "Programas y Servicios Gubernamentales",
    schemesSubtitle: "Encuentra programas según tu perfil. Simplifica documentos oficiales de inmediato.",
    searchPlaceholder: "Buscar programas (ej. salud, pensión, solar)...",
    filterAll: "Todos los Planes",
    filterStudent: "Estudiantes",
    filterSenior: "Adultos Mayores",
    filterBusiness: "Empresarios",
    filterFarmer: "Agricultores",
    
    schemeSimplifierHeader: "Simplificador de Políticas con IA",
    schemeSimplifierSubtitle: "Pega un párrafo de política complejo, término legal o boletín oficial para obtener una explicación simple.",
    simplifierPlaceholder: "Pega el texto complejo aquí (ej. 'De conformidad con la Sección 4-B del Decreto de Bienestar de 2026, los solicitantes que busquen subvenciones bajo el inciso C deben presentar recibos...')",
    simplifierBtn: "Simplificar con IA",
    simplifierResultTitle: "Desglose Simplificado de la Política",
    
    eligibilityWizardHeader: "Verificar Elegibilidad para Planes",
    eligibilityWizardSubtitle: "Ingresa tus datos a continuación para ver a qué programas calificas y consultar la lista de documentos.",
    ageLabel: "Tu Edad",
    incomeLabel: "Ingresos Anuales Familiares ($)",
    occupationLabel: "Ocupación",
    occupationPl: "Selecciona ocupación...",
    occStudent: "Estudiante",
    occSenior: "Jubilado / Mayor",
    occFarmer: "Agricultor / Ganadero",
    occBusiness: "Dueño de Negocio / Autoempleado",
    occEmployed: "Empleado Asalariado",
    occUnemployed: "Desempleado",
    checkBtn: "Analizar Elegibilidad y Documentos",
    eligibleTitle: "Programas Recomendados y Lista",
    eligibleNone: "No se encontraron programas coincidentes. Modifica tus filtros o consulta con el Acompañante IA.",
    requiredDocs: "Lista de Documentos Requeridos",

    settingsTitle: "Configuración del Sistema",
    settingsSubtitle: "Configura tu idioma, tema y clave API de Gemini para la integración en vivo.",
    languageLabel: "Idioma de Interfaz",
    themeLabel: "Modo de Tema",
    themeDark: "Glow Dark Mode",
    themeLight: "Glow Light Mode",
    apiKeyLabel: "Clave API de Gemini (Opcional)",
    apiKeyHelp: "Ingresa tu clave API de Gemini desde Google AI Studio. Esto permite que el Asistente realice consultas reales e inteligentes en vivo desde tu navegador. Se guardan localmente.",
    apiKeyPlaceholder: "AIzaSy...",
    saveSettings: "Guardar Configuración",
    settingsSavedMsg: "¡Configuración guardada correctamente!",
    
    // Aadhaar Verification translations
    aadhaarHeader: "Verificación de Tarjeta Aadhaar y Autocompletado",
    aadhaarSubtitle: "Verifique su Aadhaar mediante el control Verhoeff y extracción OCR.",
    aadhaarInputLabel: "Ingrese número Aadhaar de 12 dígitos",
    aadhaarPlaceholder: "ej., 1234 5678 9012",
    aadhaarUploadLabel: "Subir imagen de Aadhaar (Extracción OCR)",
    aadhaarUploadHelp: "Arrastre o suba un escaneo. Autocompleta nombre, edad y ocupación.",
    aadhaarVerifyBtn: "Verificar Detalles Aadhaar",
    aadhaarDemoBtn: "Cargar Tarjeta Demo (OCR de Prueba)",
    aadhaarVerifiedSuccess: "¡Aadhaar verificado con éxito! Detalles autocompletados.",
    aadhaarInvalidErr: "¡Error de verificación! Número Aadhaar inválido.",
    aadhaarOcrProcessing: "Procesando documento Aadhaar (AI OCR)...",
    aadhaarOcrError: "Error al extraer datos. Intente escribir manualmente.",
    aadhaarVerifyAutofillBtn: "Autocompletar Formulario de Elegibilidad",
    aadhaarStatusVerified: "Aadhaar Verificado",
    
    // Global Scheme Search translations
    globalSearchBtn: "Buscar Planes Globales y Futuros (AI)",
    globalSearchPlaceholder: "ej., PM-Kisan, NHS, Subsidios verdes 2027...",
    globalSearchTitle: "Explorador de Planes Globales y Futuros con IA",
    globalSearchRunning: "Buscando en bases de datos mundiales y prediciendo nuevos planes...",
    globalSearchCountry: "País",
    globalSearchStatus: "Estado",
  },
  fr: {
    appName: "CivicEase AI",
    companionName: "Compagnon Civique IA",
    companionSubtitle: "En ligne • Assistant Public",
    
    navDashboard: "Tableau de Bord",
    navCompanion: "Compagnon IA",
    navGrievances: "Signaler un Problème",
    navSchemes: "Programmes & Services",
    navSettings: "Paramètres",

    dashWelcome: "Bon retour, Citoyen",
    dashSubtitle: "Accédez à des ressources simplifiées, obtenez de l'aide de l'IA et signalez des problèmes locaux.",
    dashStatActiveComplaints: "Signalements Actifs",
    dashStatResolvedComplaints: "Problèmes Résolus",
    dashStatCitizenScore: "Programmes Éligibles",
    dashRecentNews: "Actualités Politiques (Simplifiées)",
    dashRecentNewsSubtitle: "Projets de loi et directives complexes vulgarisés par CivicEase IA.",
    newsItem1Title: "Loi sur l'Extension de la Sécurité Sanitaire Nationale 2026",
    newsItem1Desc: "Élargit la couverture pour les familles ayant des revenus inférieurs à 60 000 $. Réduit le ticket modérateur de 25 % pour les aînés.",
    newsItem2Title: "Programme de Subvention de l'Énergie Solaire Résidentielle",
    newsItem2Desc: "Les citoyens peuvent bénéficier d'un remboursement allant jusqu'à 40 % sur les panneaux solaires. Inscriptions ouvertes jusqu'en déc 2026.",
    newsItem3Title: "Portail Unique de Licence pour les Startups",
    newsItem3Desc: "Regroupe les licences municipales, nationales et environnementales dans une demande unique. Délai d'approbation réduit à 7 jours.",
    quickActions: "Actions Rapides",
    actionChat: "Discuter avec l'IA",
    actionReport: "Signaler un Nid-de-poule / Fuite d'Eau",
    actionCheckEligibility: "Vérifier l'Éligibilité aux Programmes",

    chatInputPlaceholder: "Posez-moi des questions sur les services publics, les documents requis, ou les lois...",
    chatSend: "Envoyer",
    chatWelcomeMsg: "Bonjour ! Je suis votre Compagnon Civique IA. Je peux vous aider à vulgariser des textes officiels, vous recommander des aides sociales, vous guider dans vos pièces justificatives, ou rédiger un signalement public. Que puis-je faire pour vous aujourd'hui ?",
    chatRealTimeActive: "Connecté à l'API Gemini (Live)",
    chatMockActive: "Assistant hors ligne actif (Mode Gemini)",
    
    grievanceTitle: "Signaler une Anomalie Publique",
    grievanceSubtitle: "Déclarez un problème dans votre quartier. Notre IA le classera, l'affectera au bon service et rédigera votre lettre officielle.",
    formIssueTitle: "Titre du Problème",
    formIssueTitlePl: "ex. Nid-de-poule profond Rue de la Paix",
    formCategory: "Catégorie",
    formCategorySelect: "Sélectionnez une Catégorie",
    formDesc: "Description",
    formDescPl: "Décrivez le problème en détail. Précisez la localisation, la durée et l'impact sur le voisinage.",
    formLocation: "Adresse / Point de Repère",
    formLocationPl: "ex. Près du croisement du marché principal",
    formFile: "Ajouter une Photo (Optionnel)",
    formSubmit: "Soumettre le Signalement",
    
    trackerTitle: "Suivi des Signalements",
    trackerSubtitle: "Suivez l'avancement de la résolution de vos réclamations en temps réel.",
    statusSubmitted: "Soumis",
    statusReview: "En Cours d'Examen",
    statusAssigned: "Service Dépêché",
    statusResolved: "Résolu",
    tabForm: "Nouveau Signalement",
    tabTracker: "Suivi Actif",
    grievanceAILetterTitle: "Lettre Officielle Rédigée par l'IA",
    grievanceAILetterDesc: "Copiez et envoyez cette demande officielle à votre conseiller municipal ou chef de service :",
    copyBtn: "Copier la Lettre",
    copiedAlert: "Lettre copiée dans le presse-papiers !",
    
    schemesHeader: "Programmes et Services Publics",
    schemesSubtitle: "Découvrez des programmes adaptés à votre profil. Simplifiez des textes administratifs complexes.",
    searchPlaceholder: "Rechercher des programmes (ex. santé, retraite, solaire)...",
    filterAll: "Tous les Programmes",
    filterStudent: "Étudiants",
    filterSenior: "Séniors",
    filterBusiness: "Chefs d'Entreprise",
    filterFarmer: "Agriculteurs",
    
    schemeSimplifierHeader: "Simplificateur de Textes Administratifs IA",
    schemeSimplifierSubtitle: "Collez un paragraphe de loi, terme juridique ou circulaire officielle pour obtenir un résumé simple.",
    simplifierPlaceholder: "Collez le texte officiel ici (ex. 'En application de l'article 4-B du décret d'aide sociale de 2026, les demandeurs sollicitant une subvention au titre du paragraphe C doivent produire des justificatifs...')",
    simplifierBtn: "Simplifier avec l'IA",
    simplifierResultTitle: "Explication Simplifiée",
    
    eligibilityWizardHeader: "Vérifier son Éligibilité",
    eligibilityWizardSubtitle: "Renseignez vos informations ci-dessous pour identifier les aides éligibles et obtenir votre liste de pièces.",
    ageLabel: "Votre Âge",
    incomeLabel: "Revenu Annuel du Foyer ($)",
    occupationLabel: "Profession",
    occupationPl: "Sélectionnez votre profession...",
    occStudent: "Étudiant",
    occSenior: "Retraité / Sénior",
    occFarmer: "Agriculteur",
    occBusiness: "Chef d'Entreprise / Indépendant",
    occEmployed: "Salarié",
    occUnemployed: "Sans Emploi",
    checkBtn: "Analyser l'Éligibilité & Documents",
    eligibleTitle: "Programmes Conseillés & Documents requis",
    eligibleNone: "Aucun programme correspondant trouvé. Modifiez vos filtres ou interrogez le Compagnon IA.",
    requiredDocs: "Liste des Pièces Justificatives",

    settingsTitle: "Paramètres du Système",
    settingsSubtitle: "Configurez la langue, le thème visuel, et votre clé API Gemini pour l'assistant connecté.",
    languageLabel: "Langue de l'Interface",
    themeLabel: "Mode d'affichage",
    themeDark: "Glow Dark Mode",
    themeLight: "Glow Light Mode",
    apiKeyLabel: "Clé API Gemini (Optionnel)",
    apiKeyHelp: "Entrez votre clé API Gemini obtenue sur Google AI Studio. Cela permet au Compagnon IA d'effectuer de véritables requêtes intelligentes. Les clés restent stockées localement.",
    apiKeyPlaceholder: "AIzaSy...",
    saveSettings: "Enregistrer la Configuration",
    settingsSavedMsg: "Configuration mise à jour avec succès !",
    
    // Aadhaar Verification translations
    aadhaarHeader: "Vérification de la Carte Aadhaar & Remplissage",
    aadhaarSubtitle: "Vérifiez votre Aadhaar via l'algorithme Verhoeff et l'extraction OCR.",
    aadhaarInputLabel: "Saisir le numéro Aadhaar à 12 chiffres",
    aadhaarPlaceholder: "ex., 1234 5678 9012",
    aadhaarUploadLabel: "Déposer l'image d'Aadhaar (Extraction OCR)",
    aadhaarUploadHelp: "Déposez le scan pour remplir automatiquement nom, âge et profession.",
    aadhaarVerifyBtn: "Vérifier les Détails Aadhaar",
    aadhaarDemoBtn: "Charger une Démo (Simulation OCR)",
    aadhaarVerifiedSuccess: "Aadhaar vérifié avec succès ! Formulaire rempli.",
    aadhaarInvalidErr: "Échec de validation ! Numéro Aadhaar invalide.",
    aadhaarOcrProcessing: "Analyse du document Aadhaar (IA OCR)...",
    aadhaarOcrError: "Impossible d'extraire les données. Veuillez saisir manuellement.",
    aadhaarVerifyAutofillBtn: "Remplir le Formulaire d'Éligibilité",
    aadhaarStatusVerified: "Aadhaar Vérifié",
    
    // Global Scheme Search translations
    globalSearchBtn: "Rechercher Programmes Globaux & Futurs (IA)",
    globalSearchPlaceholder: "ex., PM-Kisan, NHS, Aide verte 2027...",
    globalSearchTitle: "Explorateur IA de Programmes Globaux & Futurs",
    globalSearchRunning: "Recherche en cours et prédiction des futurs programmes...",
    globalSearchCountry: "Pays",
    globalSearchStatus: "Statut",
  }
};

const SCHEMES_DATA = [
  {
    id: "scheme-1",
    title: {
      en: "National Health Security Expansion Program",
      hi: "राष्ट्रीय स्वास्थ्य सुरक्षा विस्तार कार्यक्रम",
      es: "Programa de Expansión de Seguridad de Salud Nacional",
      fr: "Programme d'Extension de la Sécurité Sanitaire Nationale"
    },
    department: {
      en: "Department of Health & Family Welfare",
      hi: "स्वास्थ्य एवं परिवार कल्याण विभाग",
      es: "Departamento de Salud y Bienestar Familiar",
      fr: "Ministère de la Santé et du Bien-être Familial"
    },
    brief: {
      en: "Provides zero-cost medical coverage and subsidized medicines for low-and-middle-income families.",
      hi: "कम और मध्यम आय वाले परिवारों के लिए मुफ्त चिकित्सा कवरेज और रियायती दवाएं प्रदान करता है।",
      es: "Proporciona cobertura médica sin costo y medicamentos subsidiados para familias de ingresos bajos y medios.",
      fr: "Offre une couverture médicale gratuite et des médicaments subventionnés pour les familles à faibles et moyens revenus."
    },
    category: "health",
    minAge: 0,
    maxAge: 120,
    maxIncome: 60000,
    allowedOccupations: ["student", "farmer", "employed", "unemployed", "senior", "business"],
    requiredDocs: {
      en: ["Proof of Annual Income (under $60,000)", "National Identification Card (Aadhar / SSN / National ID)", "Recent Proof of Address (Utility bill, Rent lease)"],
      hi: ["वार्षिक आय का प्रमाण ($60,000 से कम)", "राष्ट्रीय पहचान पत्र (आधार / वोटर आईडी)", "पते का हालिया प्रमाण (बिजली बिल, किराया समझौता)"],
      es: ["Prueba de ingresos anuales (menos de $60,000)", "Tarjeta de Identificación Nacional", "Comprobante de domicilio reciente"],
      fr: ["Justificatif de revenu annuel (moins de 60 000 $)", "Carte nationale d'identité / Passeport", "Justificatif de domicile récent (Facture d'eau/électricité)"]
    }
  },
  {
    id: "scheme-2",
    title: {
      en: "Senior Citizen Dignity Pension Scheme",
      hi: "वरिष्ठ नागरिक सम्मान पेंशन योजना",
      es: "Pensión Dignidad para Adultos Mayores",
      fr: "Allocation de Retraite et Dignité pour Séniors"
    },
    department: {
      en: "Social Justice and Welfare Ministry",
      hi: "सामाजिक न्याय और कल्याण मंत्रालय",
      es: "Ministerio de Justicia Social y Bienestar",
      fr: "Ministère de la Justice Sociale et des Affaires Sociales"
    },
    brief: {
      en: "Guarantees a monthly allowance of $350 for retired citizens above the age of 60 to assist with living expenses.",
      hi: "जीवन यापन के खर्च में सहायता के लिए 60 वर्ष से अधिक आयु के सेवानिवृत्त नागरिकों को $350 के मासिक भत्ते की गारंटी देता है।",
      es: "Garantiza un subsidio mensual de $350 para ciudadanos jubilados mayores de 60 años para gastos de subsistencia.",
      fr: "Garantit une allocation mensuelle de 350 $ pour les citoyens retraités de plus de 60 ans pour les aider dans leurs dépenses quotidiennes."
    },
    category: "senior",
    minAge: 60,
    maxAge: 120,
    maxIncome: 45000,
    allowedOccupations: ["senior", "unemployed"],
    requiredDocs: {
      en: ["Official Birth Certificate (Proof of Age 60+)", "Bank Account Details (Direct deposit)", "Declaration of non-active employment"],
      hi: ["आधिकारिक जन्म प्रमाण पत्र (60+ आयु का प्रमाण)", "बैंक खाता विवरण (सीधा जमा करने के लिए)", "सक्रिय रोजगार न होने की घोषणा"],
      es: ["Certificado de Nacimiento (Prueba de edad 60+)", "Datos de cuenta bancaria", "Declaración de no empleo activo"],
      fr: ["Certificat officiel de naissance (Preuve d'âge 60+)", "Relevé d'identité bancaire (RIB)", "Déclaration sur l'honneur d'inactivité professionnelle"]
    }
  },
  {
    id: "scheme-3",
    title: {
      en: "Clean Energy Residential Roof Grant",
      hi: "स्वच्छ ऊर्जा आवासीय छत अनुदान",
      es: "Subvención para Techos Residenciales de Energía Limpia",
      fr: "Subvention d'Énergie Propre pour Toits Résidentiels"
    },
    department: {
      en: "Ministry of Renewable Energy & Power",
      hi: "नवीन और नवीकरणीय ऊर्जा मंत्रालय",
      es: "Ministerio de Energía Renovable",
      fr: "Ministère de la Transition Énergétique"
    },
    brief: {
      en: "Provides up to 40% rebate and zero-interest loans for installing solar energy systems on primary residences.",
      hi: "प्राथमिक आवासों पर सौर ऊर्जा प्रणाली स्थापित करने के लिए 40% तक की छूट और शून्य-ब्याज ऋण प्रदान करता है।",
      es: "Proporciona hasta un 40% de reembolso y préstamos a tasa cero para la instalación de sistemas de energía solar en residencias primarias.",
      fr: "Fournit jusqu'à 40 % de remboursement et des prêts à taux zéro pour l'installation de panneaux solaires sur la résidence principale."
    },
    category: "farmer",
    minAge: 18,
    maxAge: 90,
    maxIncome: 120000,
    allowedOccupations: ["farmer", "business", "employed", "senior"],
    requiredDocs: {
      en: ["Property Ownership Deed / Land Registry Certificate", "Recent electricity consumption history (Last 6 months)", "Certified quotation from a registered solar installation partner"],
      hi: ["संपत्ति स्वामित्व विलेख / भूमि रजिस्ट्री प्रमाणपत्र", "हालिया बिजली खपत इतिहास (पिछले 6 महीने)", "पंजीकृत सौर स्थापना भागीदार से प्रमाणित कोटेशन"],
      es: ["Escritura de propiedad / Certificado de registro de la propiedad", "Historial de consumo de electricidad reciente (Últimos 6 meses)", "Presupuesto certificado de un instalador solar registrado"],
      fr: ["Titre de propriété / Acte de vente du logement", "Historique de consommation d'électricité (6 derniers mois)", "Devis certifié d'un installateur solaire agréé (RGE)"]
    }
  },
  {
    id: "scheme-4",
    title: {
      en: "Youth Skill Upgrading & Startup Grant",
      hi: "युवा कौशल उन्नयन और स्टार्टअप अनुदान",
      es: "Beca de Innovación Juvenil y Apoyo a Nuevas Empresas",
      fr: "Subvention d'Aide aux Startups et Revalorisation des Compétences"
    },
    department: {
      en: "Ministry of Commerce, Industries & Skill Development",
      hi: "वाणिज्य, उद्योग और कौशल विकास मंत्रालय",
      es: "Ministerio de Comercio, Industrias y Desarrollo de Habilidades",
      fr: "Ministère du Commerce, des Industries et de l'Emploi"
    },
    brief: {
      en: "A financial grant up to $10,000 for students and young entrepreneurs to fund vocational learning or seed-stage startups.",
      hi: "व्यावसायिक शिक्षा या शुरुआती चरण के स्टार्टअप को वित्तपोषित करने के लिए छात्रों और युवा उद्यमियों के लिए $10,000 तक का वित्तीय अनुदान।",
      es: "Una subvención financiera de hasta $10,000 para estudiantes y jóvenes emprendedores para financiar estudios técnicos o startups en etapa semilla.",
      fr: "Une subvention financière allant jusqu'à 10 000 $ pour les étudiants et jeunes entrepreneurs pour financer des formations techniques ou des startups d'amorçage."
    },
    category: "student",
    minAge: 18,
    maxAge: 35,
    maxIncome: 80000,
    allowedOccupations: ["student", "business", "unemployed"],
    requiredDocs: {
      en: ["Proof of Enrollment in recognized Institution or Business Incorporation Deed", "Business Proposal Plan / Course Syllabus", "Identity Document"],
      hi: ["मान्यता प्राप्त संस्थान में नामांकन का प्रमाण या व्यवसाय निगमन विलेख", "व्यावसायिक प्रस्ताव योजना / पाठ्यक्रम पाठ्यक्रम", "पहचान दस्तावेज"],
      es: ["Prueba de inscripción en institución reconocida o Acta constitutiva de la empresa", "Plan o propuesta de negocios / Plan de estudios del curso", "Documento de identidad oficial"],
      fr: ["Justificatif d'inscription dans un établissement agréé ou Kbis de la startup", "Dossier de projet d'entreprise / Plan de formation", "Pièce d'identité officielle"]
    }
  },
  {
    id: "scheme-5",
    title: {
      en: "Sustainable Farming Irrigation Subsidy",
      hi: "सतत कृषि सिंचाई सब्सिडी",
      es: "Subsidio de Riego para Agricultura Sostenible",
      fr: "Subvention d'Irrigation Agricole Durable"
    },
    department: {
      en: "Department of Agriculture & Water Resources",
      hi: "कृषि और जल संसाधन विभाग",
      es: "Departamento de Agricultura y Recursos Hídricos",
      fr: "Ministère de l'Agriculture et des Ressources en Eau"
    },
    brief: {
      en: "Subsidizes 75% of costs for purchasing drip irrigation systems and solar water pumps for small-scale holdings.",
      hi: "छोटे खेतों के लिए ड्रिप सिंचाई प्रणाली और सौर जल पंप खरीदने के लिए 75% लागत की सब्सिडी देता है।",
      es: "Subsidia el 75% de los costos para la compra de sistemas de riego por goteo y bombas de agua solares para pequeños agricultores.",
      fr: "Subventionne 75 % des coûts d'achat de systèmes d'irrigation goutte-à-goutte et de pompes à eau solaires pour les petites exploitations."
    },
    category: "farmer",
    minAge: 18,
    maxAge: 85,
    maxIncome: 50000,
    allowedOccupations: ["farmer"],
    requiredDocs: {
      en: ["Land ownership certificate or lease proof (under 10 hectares)", "Agricultural Practitioner Certificate (Farmer Card)", "Bank statement details"],
      hi: ["भूमि स्वामित्व प्रमाण पत्र या पट्टा प्रमाण (10 हेक्टेयर से कम)", "कृषि व्यवसायी प्रमाण पत्र (किसान कार्ड)", "बैंक विवरण"],
      es: ["Certificado de propiedad de la tierra o arrendamiento (menos de 10 hectáreas)", "Certificación de productor agrícola (Tarjeta de agricultor)", "Detalles de cuenta bancaria"],
      fr: ["Certificat de propriété agricole ou bail rural (moins de 10 hectares)", "Carte professionnelle agricole / Justificatif d'exploitant", "Relevé d'identité bancaire"]
    }
  }
];

const POPULAR_SERVICES = [
  {
    id: "service-passport",
    name: {
      en: "Passport Application & Renewal Assistance",
      hi: "पासपोर्ट आवेदन एवं नवीनीकरण सहायता",
      es: "Tramitación y Renovación de Pasaporte",
      fr: "Demande et Renouvellement de Passeport"
    },
    estTime: {
      en: "10-15 business days",
      hi: "10-15 व्यावसायिक दिन",
      es: "10-15 días hábiles",
      fr: "10 à 15 jours ouvrables"
    },
    docs: {
      en: ["Proof of Birth (Birth Certificate/School Certificate)", "Proof of Address (Utility Bill, Bank Statement)", "Two Passport-Sized Photographs (White background)", "Existing Passport (for renewal applications)"],
      hi: ["जन्म का प्रमाण (जन्म प्रमाण पत्र/स्कूल प्रमाण पत्र)", "पते का प्रमाण (बिजली बिल, बैंक विवरण)", "दो पासपोर्ट आकार के फोटो (सफेद पृष्ठभूमि)", "मौजूदा पासपोर्ट (नवीनीकरण के लिए)"],
      es: ["Prueba de nacimiento (Acta de nacimiento o certificado escolar)", "Comprobante de domicilio (Servicios, extracto bancario)", "Dos fotografías tamaño pasaporte (Fondo blanco)", "Pasaporte existente (para solicitudes de renovación)"],
      fr: ["Justificatif de naissance (Acte de naissance)", "Justificatif de domicile (Facture d'énergie, avis d'imposition)", "Deux photos d'identité récentes aux normes", "Ancien passeport (en cas de renouvellement)"]
    }
  },
  {
    id: "service-license",
    name: {
      en: "Driver's License Renewal",
      hi: "ड्राइविंग लाइसेंस नवीनीकरण",
      es: "Renovación de Licencia de Conducir",
      fr: "Renouvellement de Permis de Conduire"
    },
    estTime: {
      en: "3-5 business days",
      hi: "3-5 व्यावसायिक दिन",
      es: "3-5 días hábiles",
      fr: "3 à 5 jours ouvrables"
    },
    docs: {
      en: ["Current Driver's License details", "Physical Fitness Certificate / Vision Test from certified doctor", "Proof of Address", "Processing Fee Receipt"],
      hi: ["वर्तमान ड्राइविंग लाइसेंस विवरण", "प्रमाणित डॉक्टर से शारीरिक फिटनेस प्रमाणपत्र / दृष्टि परीक्षण", "पते का प्रमाण", "प्रसंस्करण शुल्क रसीद"],
      es: ["Detalles de la licencia de conducir actual", "Certificado médico de aptitud física y visual de un doctor autorizado", "Comprobante de domicilio", "Recibo de pago de derechos"],
      fr: ["Permis de conduire actuel", "Certificat médical d'aptitude à la conduite (test de vision)", "Justificatif de domicile", "Justificatif de paiement de la taxe de renouvellement"]
    }
  },
  {
    id: "service-business",
    name: {
      en: "Small Business Registration (Sole Proprietorship)",
      hi: "लघु व्यवसाय पंजीकरण (एकल स्वामित्व)",
      es: "Registro de Pequeña Empresa (Persona Física/Unipersonal)",
      fr: "Création d'Entreprise Individuelle (Micro-entreprise)"
    },
    estTime: {
      en: "5-7 business days",
      hi: "5-7 व्यावसायिक दिन",
      es: "5-7 días hábiles",
      fr: "5 à 7 jours ouvrables"
    },
    docs: {
      en: ["Business Name Registration Application", "Founder's Identity Proof (PAN / Tax ID & Passport)", "Registered Office Address proof (Lease agreement / Consent letter)", "NOC from local municipality body"],
      hi: ["व्यवसाय नाम पंजीकरण आवेदन", "संस्थापक का पहचान प्रमाण (पैन / टैक्स आईडी और पासपोर्ट)", "पंजीकृत कार्यालय के पते का प्रमाण (किराया समझौता / सहमति पत्र)", "स्थानीय नगर पालिका से अनापत्ति प्रमाण पत्र (NOC)"],
      es: ["Solicitud de registro de nombre comercial", "Identificación oficial del fundador (RFC / Identificación fiscal)", "Comprobante de domicilio de la oficina registrada", "Certificado de zonificación o no objeción municipal"],
      fr: ["Déclaration de début d'activité (Formulaire P0)", "Pièce d'identité du dirigeant et attestation de filiation", "Justificatif de domiciliation de l'entreprise (Contrat de bail)", "Attestation de non-condamnation"]
    }
  }
];

// Department configuration based on category selected
const CIVIC_DEPARTMENTS = {
  roads: {
    en: "Municipal Roads & Public Infrastructure Department",
    hi: "नगरपालिका सड़क एवं सार्वजनिक बुनियादी ढांचा विभाग",
    es: "Departamento Municipal de Caminos e Infraestructura Pública",
    fr: "Direction Municipale de la Voirie et des Infrastructures"
  },
  waste: {
    en: "Environmental Sanitation & Waste Management Office",
    hi: "पर्यावरण स्वच्छता एवं अपशिष्ट प्रबंधन कार्यालय",
    es: "Oficina de Saneamiento Ambiental y Gestión de Residuos",
    fr: "Service d'Assainissement Environnemental et Gestion des Déchets"
  },
  water: {
    en: "Water Works, Sanitation & Supply Commission",
    hi: "जल कार्य, स्वच्छता एवं आपूर्ति आयोग",
    es: "Comisión de Obras Hidráulicas, Saneamiento y Suministro",
    fr: "Régie des Eaux, de l'Assainissement et de la Distribution"
  },
  electricity: {
    en: "Public Power & Electricity Distribution Board",
    hi: "सार्वजनिक शक्ति एवं विद्युत वितरण बोर्ड",
    es: "Junta de Energía Pública y Distribución de Electricidad",
    fr: "Office Public d'Énergie et de Distribution Électrique"
  },
  safety: {
    en: "Community Safety, Law Enforcement & Civil Defense",
    hi: "सामुदायिक सुरक्षा, कानून प्रवर्तन एवं नागरिक सुरक्षा",
    es: "Seguridad Comunitaria, Aplicación de la Ley y Defensa Civil",
    fr: "Direction de la Sécurité Publique, de la Police et de la Protection Civile"
  }
};

// Export objects if node environment is active, otherwise make them global window attributes
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { UI_TRANSLATIONS, SCHEMES_DATA, POPULAR_SERVICES, CIVIC_DEPARTMENTS };
} else {
  window.UI_TRANSLATIONS = UI_TRANSLATIONS;
  window.SCHEMES_DATA = SCHEMES_DATA;
  window.POPULAR_SERVICES = POPULAR_SERVICES;
  window.CIVIC_DEPARTMENTS = CIVIC_DEPARTMENTS;
}
