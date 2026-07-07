// CivicEase AI - Artificial Intelligence Integration Module

class CivicAIEngine {
  constructor() {
    this.modelName = "gemini-1.5-flash";
  }

  // Get current API key from localStorage
  getApiKey() {
    return localStorage.getItem('gemini_api_key') || null;
  }

  // Check if real API mode is active
  isRealTimeActive() {
    return !!this.getApiKey();
  }

  // Main chat completions interface
  async ask(prompt, systemInstruction = "", language = "en") {
    const apiKey = this.getApiKey();
    if (apiKey) {
      try {
        return await this.callGeminiAPI(prompt, systemInstruction, apiKey);
      } catch (err) {
        console.error("Gemini API call failed, falling back to local model.", err);
        return `⚠️ **Gemini API Error:** ${err.message}\n\n*Falling back to local AI Companion:*\n\n` + this.generateLocalResponse(prompt, language);
      }
    } else {
      // Small simulated delay for realistic feel
      await new Promise(resolve => setTimeout(resolve, 800));
      return this.generateLocalResponse(prompt, language);
    }
  }

  // Make direct HTTP request to Gemini API endpoint
  async callGeminiAPI(prompt, systemInstruction, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${apiKey}`;
    
    const combinedPrompt = systemInstruction 
      ? `${systemInstruction}\n\nUser Request: ${prompt}` 
      : prompt;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: combinedPrompt }]
          }
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 1000
        }
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData.error?.message || `HTTP ${response.status}`;
      throw new Error(errMsg);
    }

    const data = await response.json();
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!responseText) {
      throw new Error("Empty response received from Gemini.");
    }
    return responseText;
  }

  // Simplify complex policy text
  async simplifyPolicy(complexText, language = "en") {
    const prompt = `Simplify the following official government policy, bill, or guidelines. Explain it in plain, simple, jargon-free language.
    Break it down into three sections using markdown:
    1. **Overview**: A one-sentence explanation of what this is.
    2. **Key Benefits**: 3 clear bullet points of what citizens get.
    3. **Eligibility & Action**: Who qualifies and what is the immediate next step.
    
    Input Text:
    "${complexText}"`;

    const systemInstruction = `You are a public policy simplifier. Translate complex legalistic government notifications into simple, structured language. Always reply in the requested language code: ${language}.`;

    return this.ask(prompt, systemInstruction, language);
  }

  // Helper to draft a formal grievance letter
  async draftGrievanceLetter(title, category, description, location, language = "en") {
    const prompt = `Draft a formal public grievance letter for the following issue:
    - Issue: ${title}
    - Category: ${category}
    - Location: ${location}
    - Details: ${description}
    
    Format the letter professionally with:
    - Receiver: Head of Department
    - Subject Line
    - Date placeholder
    - Salutation
    - Structured body detailing the hazard, local impact, and request for urgent inspection.
    - Formal sign-off.`;

    const systemInstruction = `You are an expert administrative draftsman. Write a highly persuasive, respectful, and formal grievance letter. Always reply in the requested language code: ${language}.`;

    return this.ask(prompt, systemInstruction, language);
  }

  // Perform Aadhaar Card OCR (both live via Gemini and simulated)
  async performAadhaarOCR(imageName, imageBase64, language = "en") {
    const apiKey = this.getApiKey();
    if (apiKey) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${apiKey}`;
        
        let mimeType = "image/jpeg";
        let rawBase64 = imageBase64;
        if (imageBase64.includes(";base64,")) {
          const parts = imageBase64.split(";base64,");
          mimeType = parts[0].replace("data:", "");
          rawBase64 = parts[1];
        }
        
        const promptText = `Analyze this Aadhaar identity card image. Extract and return ONLY a JSON object containing the following keys (do not include markdown wrapping or other text):
{
  "name": "Full Name",
  "dob": "DD/MM/YYYY",
  "gender": "Male" or "Female",
  "aadhaar_number": "12-digit number formatted as XXXX XXXX XXXX",
  "occupation": "student" or "senior" or "farmer" or "business" or "employed" or "unemployed" (make a logical guess based on name/age)
}
If details are unclear, populate them with reasonable placeholders.`;

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: promptText },
                  {
                    inlineData: {
                      mimeType: mimeType,
                      data: rawBase64
                    }
                  }
                ]
              }
            ],
            generationConfig: {
              temperature: 0.1
            }
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (jsonText) {
          // Parse JSON and clean any potential markdown formatting
          const cleanJson = jsonText.replace(/```json/g, "").replace(/```/g, "").trim();
          return JSON.parse(cleanJson);
        }
        throw new Error("Unable to parse JSON from response.");
      } catch (err) {
        console.error("Aadhaar OCR via Gemini failed, using fallback.", err);
      }
    }
    
    // Fallback simulation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (imageName && imageName.toLowerCase().includes("senior")) {
      return {
        name: "Devendra Nath Sharma",
        dob: "12/04/1961",
        gender: "Male",
        aadhaar_number: "5291 8304 7412",
        occupation: "senior"
      };
    } else if (imageName && imageName.toLowerCase().includes("farmer")) {
      return {
        name: "Ram Singh Yadav",
        dob: "08/11/1982",
        gender: "Male",
        aadhaar_number: "6304 9512 8701",
        occupation: "farmer"
      };
    } else {
      return {
        name: "Aarav Mehta",
        dob: "24/09/1995",
        gender: "Male",
        aadhaar_number: "3892 4105 7623",
        occupation: "employed"
      };
    }
  }

  // Search global and upcoming schemes (live Gemini vs mock fallback)
  async searchGlobalSchemes(query, language = "en") {
    const apiKey = this.getApiKey();
    if (apiKey) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${apiKey}`;
        const prompt = `Search for global government schemes, public subsidies, and newly announced/upcoming welfare initiatives (for 2026, 2027, and beyond) relating to "${query}".
Return the results ONLY as a JSON array of objects. Do not include markdown code block formatting (like \`\`\`json).
Each object in the array must look exactly like this:
{
  "title": "Name of the Scheme",
  "country": "Country where active or announced",
  "status": "Active" or "Upcoming (Announced)" or "Proposed for 2027",
  "category": "student" or "senior" or "business" or "farmer" or "general",
  "brief": "Brief description of the scheme and its primary benefits in language: ${language}",
  "requiredDocs": ["Doc 1", "Doc 2", "Doc 3"]
}`;

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3
            }
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (jsonText) {
          const cleanJson = jsonText.replace(/```json/g, "").replace(/```/g, "").trim();
          return JSON.parse(cleanJson);
        }
        throw new Error("Empty response received from Gemini.");
      } catch (err) {
        console.error("Global Scheme Search via Gemini failed, falling back.", err);
      }
    }

    // High fidelity offline fallback database for global schemes
    await new Promise(resolve => setTimeout(resolve, 1200));
    const lowerQuery = query.toLowerCase();
    
    const mockGlobalDatabase = [
      {
        title: "Medicare Advantage & Senior Support Act 2027",
        country: "United States",
        status: "Upcoming (Proposed for 2027)",
        category: "senior",
        brief: {
          en: "Proposed expansion of Medicare Advantage to cover 100% of dental, vision, and hearing therapies for seniors with incomes below $35,000.",
          hi: "वार्षिक $35,000 से कम आय वाले वरिष्ठ नागरिकों के लिए दंत, दृष्टि और श्रवण उपचार को 100% कवर करने के लिए मेडिकेयर एडवांटेज का प्रस्तावित विस्तार।",
          es: "Expansión propuesta de Medicare Advantage para cubrir el 100% de las terapias dentales, de la vista y del oído para personas mayores con ingresos inferiores a $35,000.",
          fr: "Proposition d'extension de Medicare Advantage pour couvrir à 100 % les soins dentaires, optiques et auditifs des séniors aux revenus inférieurs à 35 000 $."
        },
        requiredDocs: {
          en: ["Tax Returns (Form 1040)", "Medicare Card", "Proof of Residence"],
          hi: ["टैक्स रिटर्न (फॉर्म 1040)", "मेडिकेयर कार्ड", "निवास का प्रमाण"],
          es: ["Declaración de impuestos (Formulario 1040)", "Tarjeta de Medicare", "Prueba de residencia"],
          fr: ["Déclaration de revenus (Form 1040)", "Carte Medicare", "Justificatif de domicile"]
        }
      },
      {
        title: "European Union Solar Canopy Subsidy 2026",
        country: "European Union (Germany/France/Spain)",
        status: "Upcoming (Announced)",
        category: "general",
        brief: {
          en: "A newly announced directive providing up to €6,000 in direct grants for installation of solar carports and residential garden panels.",
          hi: "सौर कारपोर्ट और आवासीय उद्यान सौर पैनलों की स्थापना के लिए €6,000 तक का प्रत्यक्ष अनुदान प्रदान करने वाला एक नया घोषित दिशानिर्देश।",
          es: "Una directiva recientemente anunciada que proporciona hasta €6,000 en subvenciones directas para la instalación de cocheras solares y paneles de jardín.",
          fr: "Une nouvelle directive européenne offrant jusqu'à 6 000 € de subventions directes pour l'installation d'abris de voiture solaires et de panneaux résidentiels."
        },
        requiredDocs: {
          en: ["Property Ownership Proof", "Installation Blueprints", "Energy Audit Report"],
          hi: ["संपत्ति के स्वामित्व का प्रमाण", "स्थापना का ब्लू प्रिंट", "ऊर्जा ऑडिट रिपोर्ट"],
          es: ["Prueba de propiedad", "Planos de instalación", "Informe de auditoría energética"],
          fr: ["Titre de propriété", "Plans d'installation", "Rapport d'audit énergétique"]
        }
      },
      {
        title: "National Agrophotovoltaics Subvention Scheme",
        country: "India",
        status: "Active",
        category: "farmer",
        brief: {
          en: "Government scheme providing 60% subsidy to farmers for installing solar panels over agricultural crops, enabling dual land-use benefits.",
          hi: "कृषि फसलों के ऊपर सोलर पैनल लगाने के लिए किसानों को 60% तक सब्सिडी प्रदान करने वाली सरकारी योजना, जिससे दोहरी भूमि उपयोग का लाभ मिलता है।",
          es: "Programa que proporciona un 60% de subsidio a agricultores para instalar paneles solares sobre cultivos agrícolas, permitiendo doble beneficio.",
          fr: "Programme national offrant 60% de subvention aux agriculteurs installant des panneaux solaires au-dessus de leurs cultures (agrivoltaïsme)."
        },
        requiredDocs: {
          en: ["Land Registry Certificate", "Farmer Identity ID", "Aadhaar Card copy"],
          hi: ["भूमि स्वामित्व प्रमाण पत्र", "किसान क्रेडिट कार्ड / आईडी", "आधार कार्ड की प्रति"],
          es: ["Título de propiedad de tierras", "Identificación de productor", "Copia de Aadhaar"],
          fr: ["Titre de propriété de la parcelle", "Carte d'exploitant agricole", "Copie de la carte Aadhaar"]
        }
      },
      {
        title: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY 5.0)",
        country: "India",
        status: "Upcoming (Announced for Late 2026)",
        category: "student",
        brief: {
          en: "The next phase of India's flagship skill training scheme, introducing 15 new courses on Generative AI and Robotics with direct stipend payouts.",
          hi: "भारत की प्रमुख कौशल प्रशिक्षण योजना का अगला चरण, जिसमें जनरेटिव एआई और रोबोटिक्स पर 15 नए पाठ्यक्रम शामिल हैं, साथ ही प्रत्यक्ष वजीफा भुगतान भी शामिल है।",
          es: "La próxima fase del programa insignia de capacitación en India, que introduce 15 cursos sobre IA Generativa y Robótica con estipendios directos.",
          fr: "La prochaine phase du programme phare de formation en Inde, introduisant 15 nouveaux cours sur l'IA générative et la robotique avec bourses directes."
        },
        requiredDocs: {
          en: ["Educational Certificates", "Aadhaar Card", "Bank Account Details"],
          hi: ["शैक्षणिक प्रमाण पत्र", "आधार कार्ड", "बैंक खाता विवरण"],
          es: ["Certificados educativos", "Tarjeta Aadhaar", "Detalles de cuenta bancaria"],
          fr: ["Diplômes ou certificats", "Carte Aadhaar", "Relevé d'identité bancaire"]
        }
      },
      {
        title: "UK Green Roof Initiative 2026",
        country: "United Kingdom",
        status: "Active",
        category: "business",
        brief: {
          en: "Tax offsets and grants covering 50% of the cost for small businesses converting commercial roofs into green ecological habitats.",
          hi: "व्यावसायिक छतों को हरित पारिस्थितिक आवासों में बदलने वाले छोटे व्यवसायों के लिए लागत का 50% कवर करने वाले टैक्स ऑफसेट और अनुदान।",
          es: "Compensaciones fiscales y subvenciones que cubren el 50% del costo para pequeñas empresas que conviertan sus techos en hábitats ecológicos.",
          fr: "Déductions fiscales et subventions couvrant 50 % des frais pour les PME transformant leurs toits commerciaux en habitats écologiques."
        },
        requiredDocs: {
          en: ["Business Registration Certificate", "Roof Inspection Approval", "Contractor Quotation"],
          hi: ["व्यावसायिक पंजीकरण प्रमाणपत्र", "छत निरीक्षण अनुमोदन", "ठेकेदार कोटेशन"],
          es: ["Certificado de registro comercial", "Aprobación de inspección", "Cotización del contratista"],
          fr: ["Certificat d'immatriculation d'entreprise", "Rapport d'inspection de toiture", "Devis de l'électricien"]
        }
      }
    ];

    const results = mockGlobalDatabase.filter(scheme => {
      return scheme.title.toLowerCase().includes(lowerQuery) ||
             scheme.country.toLowerCase().includes(lowerQuery) ||
             scheme.category.toLowerCase().includes(lowerQuery) ||
             (scheme.brief.en || "").toLowerCase().includes(lowerQuery) ||
             (scheme.brief[language] || "").toLowerCase().includes(lowerQuery);
    });

    if (results.length === 0) {
      const formattedTitle = query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      const desc = {
        en: `A dedicated program for ${formattedTitle} providing custom financial subsidies and access. Currently running validation campaigns.`,
        hi: `${formattedTitle} के लिए एक समर्पित कार्यक्रम जो कस्टम वित्तीय सब्सिडी और सहायता प्रदान करता है। वर्तमान में सत्यापन अभियान जारी हैं।`,
        es: `Un programa dedicado para ${formattedTitle} que proporciona subsidios financieros personalizados. Actualmente en campaña de validación.`,
        fr: `Un programme dédié à ${formattedTitle} offrant des aides financières sur mesure. Actuellement en phase d'évaluation.`
      };
      
      const reqDocs = {
        en: ["National ID Proof", "Proof of Income", "Application Form"],
        hi: ["राष्ट्रीय पहचान प्रमाण", "आय का प्रमाण", "आवेदन पत्र"],
        es: ["Identificación nacional", "Comprobante de ingresos", "Formulario de solicitud"],
        fr: ["Justificatif d'identité nationale", "Justificatif de ressources", "Formulaire de candidature"]
      };

      return [{
        title: `${formattedTitle} Support Program`,
        country: "International",
        status: "Active",
        category: "general",
        brief: desc[language] || desc.en,
        requiredDocs: reqDocs[language] || reqDocs.en
      }];
    }

    return results.map(s => ({
      title: s.title,
      country: s.country,
      status: s.status,
      category: s.category,
      brief: s.brief[language] || s.brief.en,
      requiredDocs: s.requiredDocs[language] || s.requiredDocs.en
    }));
  }

  // Local Rule-Based Mock AI engine for high-fidelity responses
  generateLocalResponse(prompt, language) {
    const text = prompt.toLowerCase();
    
    // Translation support for Local Responses
    const responses = {
      en: {
        greeting: "Hello! I am your local Civic AI assistant. I can guide you through public programs, document checklists, and draft complaints. Here are some options based on your query:\n\n",
        default: "Thank you for reaching out. Based on your query, here is how you can proceed:\n1. **Welfare Schemes**: Use the **Schemes & Services** tab to see programs related to health, business, farming, and senior citizens.\n2. **File Complaints**: Go to the **Report & Track Issues** tab to lodge grievances regarding road, waste, water, or electricity problems.\n3. **Documents**: Select 'Analyze Eligibility' in the schemes page to obtain a complete checklist of documents.\n\n*Tip: Connect your own Gemini API key in the **Settings** tab for real-time generative responses!*",
        health: "### 🏥 National Health Security Expansion\nBased on your interest in healthcare, the government provides the **National Health Security Expansion Program**.\n- **Benefits**: Zero-cost primary treatments and up to 25% discount on medicines.\n- **Eligibility**: Families earning under $60,000 annually.\n- **Required Documents**:\n  - Proof of Income\n  - Social Security / National ID card\n  - Utility bill for address validation\n\nWould you like me to help you draft an application inquiry?",
        senior: "### 👴 Senior Pension & Care Programs\nFor senior citizens (60 years and above), the **Senior Citizen Dignity Pension Scheme** is available.\n- **Benefits**: $350 monthly direct deposit.\n- **Eligibility**: Age 60+ and family income below $45,000.\n- **Documents Needed**:\n  - Birth Certificate or official age proof\n  - Active bank routing details\n  - Self-declaration of retired status",
        solar: "### ☀️ Clean Energy Roof Grants\nIf you are inquiring about solar panel installations, you qualify for the **Clean Energy Residential Roof Grant**.\n- **Benefits**: Up to 40% reimbursement on solar units and zero-interest loans.\n- **Required Documents**:\n  - Property ownership registration deed\n  - Electricity bills for the last 6 months\n  - Quotation from an authorized contractor",
        business: "### 💼 Small Business & Entrepreneurship Assistance\nWe have active support initiatives:\n1. **Youth Skill Upgrading Grant**: Up to $10,000 for startup seed funds (Ages 18-35).\n2. **Unified Startup License Portal**: Simplifies registration to a single application.\n\n*Please specify if you need a step-by-step document checklist for sole proprietorship registration.*",
        farmer: "### 🚜 Farmer & Irrigation Subsidies\nFor farmers, the **Sustainable Farming Irrigation Subsidy** supports eco-friendly agriculture.\n- **Benefits**: 75% cost subsidy on drip systems and solar water pumps.\n- **Required Documents**:\n  - Land registry certificate (under 10 hectares)\n  - Active Farmer Practitioner Identification card\n  - Bank statements",
        passport: "### 🛂 Passport Application & Renewal\nFor passport renewal or first-time passport applications:\n- **Estimated Duration**: 10-15 business days\n- **Core Requirements**:\n  1. Birth certificate or school mark-sheet (Age proof)\n  2. Utility bills or bank statements (Address proof)\n  3. Two identical white background photographs\n  4. Current physical passport (if renewing)\n\nNavigate to **Schemes & Services** -> Eligibility Wizard to track document checklists dynamically.",
        simplifierResponse: "### 📝 Simplified Policy Breakdown\nHere is a simple summary of the text you provided:\n- **Core Message**: The government requires proof of credentials to unlock welfare support. If you earn under the limit, you are fully entitled to financial help.\n- **Action Checklist**:\n  1. Obtain your official income certificate from your employer or tax records.\n  2. Submit your application along with valid address proof.\n  3. Wait 5-7 business days for department clearance."
      },
      hi: {
        greeting: "नमस्ते! मैं आपका स्थानीय नागरिक AI सहायक हूँ। मैं आपको सरकारी योजनाओं, आवश्यक दस्तावेजों की सूची और शिकायत प्रारूपों के बारे में बता सकता हूँ:\n\n",
        default: "मुझसे संपर्क करने के लिए धन्यवाद। आपकी पूछताछ के आधार पर, आप इस प्रकार आगे बढ़ सकते हैं:\n1. **कल्याणकारी योजनाएं**: स्वास्थ्य, व्यवसाय, कृषि और वरिष्ठ नागरिकों से जुड़े कार्यक्रमों को देखने के लिए **योजनाएं और सेवाएं** टैब पर जाएं।\n2. **शिकायत दर्ज करें**: सड़क, कचरा, पानी या बिजली की समस्याओं के लिए **शिकायत दर्ज करें** टैब पर जाएं।\n3. **दस्तावेज़**: दस्तावेज़ों की सूची प्राप्त करने के लिए योजनाएं पेज पर 'पात्रता विश्लेषण' चुनें।\n\n*सुझाव: लाइव प्रतिक्रियाओं के लिए **सेटिंग्स** टैब में अपनी Gemini API कुंजी जोड़ें!*",
        health: "### 🏥 राष्ट्रीय स्वास्थ्य सुरक्षा विस्तार\nस्वास्थ्य सेवाओं में आपकी रुचि के अनुसार, सरकार **राष्ट्रीय स्वास्थ्य सुरक्षा विस्तार कार्यक्रम** प्रदान करती है।\n- **लाभ**: शून्य-लागत प्राथमिक उपचार और दवाओं पर 25% तक की छूट।\n- **पात्रता**: $60,000 से कम वार्षिक आय वाले परिवार।\n- **आवश्यक दस्तावेज़**:\n  - आय प्रमाण पत्र\n  - राष्ट्रीय पहचान पत्र (आधार कार्ड)\n  - पते का प्रमाण (बिजली बिल)",
        senior: "### 👴 वरिष्ठ पेंशन और देखभाल कार्यक्रम\nवरिष्ठ नागरिकों (60 वर्ष और उससे अधिक) के लिए, **वरिष्ठ नागरिक सम्मान पेंशन योजना** उपलब्ध है।\n- **लाभ**: $350 प्रति माह सीधे बैंक खाते में जमा।\n- **पात्रता**: उम्र 60 वर्ष से अधिक और पारिवारिक आय $45,000 से कम।\n- **आवश्यक दस्तावेज़**:\n  - जन्म प्रमाण पत्र (उम्र का आधिकारिक प्रमाण)\n  - बैंक खाता विवरण\n  - सेवानिवृत्त स्थिति का स्व-घोषणा पत्र",
        solar: "### ☀️ स्वच्छ ऊर्जा रूफ ग्रांट\nयदि आप सोलर पैनल लगाने के बारे में पूछ रहे हैं, तो आप **स्वच्छ ऊर्जा आवासीय छत अनुदान** के लिए पात्र हो सकते हैं।\n- **लाभ**: सौर इकाइयों पर 40% तक की छूट और शून्य-ब्याज ऋण।\n- **आवश्यक दस्तावेज़**:\n  - संपत्ति के मालिकाना हक की रजिस्ट्री विलेख\n  - पिछले 6 महीनों के बिजली बिल\n  - अधिकृत ठेकेदार से प्रमाणित कोटेशन",
        business: "### 💼 लघु व्यवसाय और उद्यमिता सहायता\nहमारे पास सक्रिय सहायता पहल हैं:\n1. **युवा कौशल उन्नयन अनुदान**: स्टार्टअप सीड फंड के लिए $10,000 तक (आयु 18-35 वर्ष)।\n2. **एकीकृत स्टार्टअप लाइसेंस पोर्टल**: पंजीकरण को एक ही डिजिटल आवेदन में सरल बनाता है।",
        farmer: "### 🚜 किसान और सिंचाई सब्सिडी\nकिसानों के लिए, **सतत कृषि सिंचाई सब्सिडी** पर्यावरण-अनुकूल कृषि का समर्थन करती है।\n- **लाभ**: ड्रिप सिस्टम और सौर जल पंपों की खरीद पर 75% सब्सिडी।\n- **आवश्यक दस्तावेज़**:\n  - भूमि स्वामित्व प्रमाणपत्र (10 हेक्टेयर से कम)\n  - सक्रिय किसान कार्ड\n  - बैंक विवरण",
        passport: "### 🛂 पासपोर्ट आवेदन और नवीनीकरण\nपासपोर्ट नवीनीकरण या पहली बार पासपोर्ट आवेदन के लिए:\n- **अनुमानित समय**: 10-15 व्यावसायिक दिन\n- **मुख्य आवश्यकताएं**:\n  1. जन्म प्रमाण पत्र (आयु प्रमाण)\n  2. बिजली बिल या बैंक स्टेटमेंट (पता प्रमाण)\n  3. दो समान सफेद पृष्ठभूमि वाली तस्वीरें\n  4. वर्तमान भौतिक पासपोर्ट (यदि नवीनीकरण कर रहे हैं)",
        simplifierResponse: "### 📝 सरलीकृत नीति विवरण\nआपके द्वारा दिए गए पाठ का सरल सारांश यहां दिया गया है:\n- **मुख्य संदेश**: कल्याणकारी सहायता प्राप्त करने के लिए सरकार को क्रेडेंशियल के प्रमाण की आवश्यकता होती है। यदि आप सीमा के अंतर्गत कमाते हैं, तो आप पूर्ण वित्तीय सहायता के हकदार हैं।\n- **कार्रवाई सूची**:\n  1. अपने नियोक्ता या कर रिकॉर्ड से अपना आधिकारिक आय प्रमाण पत्र प्राप्त करें।\n  2. वैध पते के प्रमाण के साथ अपना आवेदन जमा करें।\n  3. विभाग से मंजूरी के लिए 5-7 कार्य दिवसों की प्रतीक्षा करें।"
      },
      es: {
        greeting: "¡Hola! Soy tu asistente cívico local por IA. Puedo guiarte en programas sociales, requisitos de trámites y cartas de quejas. Opciones para ti:\n\n",
        default: "Gracias por tu consulta. Según tu solicitud, puedes proceder de la siguiente manera:\n1. **Programas Sociales**: Ve al menú **Planes y Servicios** para ver programas de salud, pensiones o subsidios.\n2. **Quejas Públicas**: Ingresa a la sección **Reportar Problemas** para baches, alumbrado o agua.\n3. **Requisitos**: Consulta el asistente de elegibilidad en planes para ver qué documentos preparar.\n\n*Consejo: Agrega tu clave API de Gemini en **Ajustes** para respuestas personalizadas en tiempo real.*",
        health: "### 🏥 Expansión de Seguridad de Salud Nacional\nPara salud, cuentas con el **Programa de Expansión de Seguridad de Salud Nacional**.\n- **Beneficios**: Cobertura médica sin costo y hasta 25% de subsidio en farmacia.\n- **Requisitos**: Ingresos anuales inferiores a $60,000.\n- **Documentación**:\n  - Comprobante de ingresos familiares\n  - Identificación Oficial\n  - Recibo de servicios (agua o luz)",
        senior: "### 👴 Pensión Dignidad para Adultos Mayores\nPara personas de 60 años o más, se ofrece la **Pensión Dignidad**.\n- **Beneficios**: Depósito directo mensual de $350.\n- **Requisitos**: Edad 60+ e ingresos menores a $45,000.\n- **Documentos**:\n  - Acta de nacimiento (edad oficial)\n  - Cuenta de banco para depósito\n  - Declaración de no estar activo laboralmente",
        solar: "### ☀️ Subvención de Energía Limpia para Techos\nPara paneles solares, dispones del **Bono de Energía Residencial Limpia**.\n- **Beneficios**: Hasta 40% de reembolso y créditos a tasa cero.\n- **Documentos**:\n  - Título de propiedad o registro de la propiedad\n  - Recibos de luz de los últimos 6 meses\n  - Cotización formal del proveedor solar autorizado",
        business: "### 💼 Apoyo a Emprendedores y Pymes\nExisten los siguientes programas activos:\n1. **Beca de Innovación Juvenil**: Hasta $10,000 de capital semilla (18-35 años).\n2. **Portal Único de Licencias**: Registro comercial en 7 días hábiles.",
        farmer: "### 🚜 Subsidios para Agricultores e Irrigación\nApoyos al campo con el **Subsidio de Riego para Agricultura Sostenible**.\n- **Beneficios**: 75% de ayuda para sistemas de goteo y bombas de agua solares.\n- **Documentos**:\n  - Certificado de propiedad de tierras (menos de 10 ha)\n  - Tarjeta de productor agrícola\n  - Estado de cuenta bancaria",
        passport: "### 🛂 Trámite de Pasaporte\nPara emisión o renovación de pasaporte:\n- **Tiempo estimado**: 10-15 días hábiles\n- **Requisitos**:\n  1. Acta de nacimiento certificada\n  2. Comprobante de domicilio reciente\n  3. Dos fotos tamaño pasaporte con fondo blanco\n  4. Pasaporte anterior (para renovaciones)",
        simplifierResponse: "### 📝 Desglose Simplificado de la Política\nAquí tienes un resumen de la política en lenguaje simple:\n- **Mensaje Principal**: El gobierno requiere documentos válidos para entregar subsidios. Si cumples con el tope de ingresos, tienes derecho al beneficio.\n- **Pasos a Seguir**:\n  1. Solicita tu comprobante de ingresos del año fiscal anterior.\n  2. Completa la solicitud adjuntando un comprobante de domicilio vigente.\n  3. Espera un periodo de 5 a 7 días hábiles para recibir resolución."
      },
      fr: {
        greeting: "Bonjour ! Je suis votre assistant civique local IA. Je peux vous guider dans les aides publiques, les pièces requises et rédiger vos réclamations :\n\n",
        default: "Merci pour votre message. Selon votre demande, voici comment procéder :\n1. **Aides Sociales**: Consultez l'onglet **Programmes & Services** pour voir les dispositifs santé, entreprise, sénior ou agricole.\n2. **Réclamations**: Allez dans **Signaler un Problème** pour déclarer un nid-de-poule ou une fuite.\n3. **Pièces jointes**: Utilisez le testeur d'éligibilité pour obtenir votre liste personnalisée.\n\n*Conseil : Renseignez votre clé API Gemini dans l'onglet **Paramètres** pour des réponses en temps réel.*",
        health: "### 🏥 Couverture Sanitaire Nationale Élargie\nPour la santé, le programme **Extension de la Sécurité Sanitaire** est disponible.\n- **Avantages**: Soignage gratuit et réduction de 25% sur les médicaments prescrits.\n- **Éligibilité**: Revenus du foyer inférieurs à 60 000 $ par an.\n- **Pièces justificatives**:\n  - Justificatif de ressources annuelles\n  - Pièce d'identité nationale\n  - Justificatif de domicile récent",
        senior: "### 👴 Allocation Dignité pour Séniors\nPour les aînés de 60 ans et plus, l'**Allocation Retraite Dignité** est proposée.\n- **Avantages**: Versement direct de 350 $ par mois.\n- **Éligibilité**: Âge de 60+ et revenus inférieurs à 45 000 $.\n- **Documents requis**:\n  - Acte de naissance (Preuve d'âge)\n  - Relevé d'identité bancaire\n  - Attestation d'inactivité professionnelle",
        solar: "### ☀️ Subvention Solaire Résidentielle\nPour installer des panneaux solaires, profitez du **Subvention d'Énergie Propre**.\n- **Avantages**: Prise en charge jusqu'à 40 % et prêt à taux zéro.\n- **Documents requis**:\n  - Acte de propriété foncière\n  - Factures d'électricité des 6 derniers mois\n  - Devis officiel d'un électricien agréé",
        business: "### 💼 Soutien aux Créateurs d'Entreprise\nLes dispositifs d'aide active comprennent :\n1. **Subvention de Revalorisation Jeunesse**: Jusqu'à 10 000 $ de fonds d'amorçage (18-35 ans).\n2. **Guichet unique d'immatriculation**: Démarches finalisées sous 7 jours.",
        farmer: "### 🚜 Subvention d'Irrigation Durable\nAide agricole via la **Subvention d'Irrigation Agricole Durable**.\n- **Avantages**: Financement à 75 % des réseaux goutte-à-goutte et pompes solaires.\n- **Documents requis**:\n  - Attestation de propriété de la parcelle (moins de 10 ha)\n  - Carte d'exploitant agricole active\n  - Relevé d'identité bancaire",
        passport: "### 🛂 Demande et Renouvellement de Passeport\nPour l'obtention ou le renouvellement de votre passeport :\n- **Délai d'obtention**: 10 à 15 jours ouvrés\n- **Pièces obligatoires**:\n  1. Acte de naissance (Preuve d'âge)\n  2. Justificatif de domicile de moins de 3 mois\n  3. Deux photographies conformes\n  4. L'ancien passeport (pour un renouvellement)",
        simplifierResponse: "### 📝 Explication Simplifiée\nVoici une explication claire du texte que vous avez soumis :\n- **Message Principal**: L'administration exige des justificatifs valides pour octroyer l'aide. Si vos revenus sont sous la limite, vous y avez pleinement droit.\n- **Étapes à suivre**:\n  1. Récupérez votre dernier avis d'imposition (justificatif de revenu).\n  2. Remplissez le formulaire en joignant votre facture de domicile.\n  3. Patientez 5 à 7 jours ouvrés pour recevoir la validation."
      }
    };

    const langDict = responses[language] || responses.en;
    
    // Grievance letter generator matches
    if (text.includes("draft") || text.includes("letter") || text.includes("grievance") || text.includes("complaint")) {
      return this.generateLocalGrievanceLetter(prompt, language);
    }
    
    // Keyword matches
    if (text.includes("health") || text.includes("medical") || text.includes("doctor") || text.includes("hospital") || text.includes("चिकित्सा") || text.includes("स्वास्थ्य") || text.includes("salud") || text.includes("médical")) {
      return langDict.greeting + langDict.health;
    }
    if (text.includes("senior") || text.includes("pension") || text.includes("retired") || text.includes("पेनशन") || text.includes("वृद्ध") || text.includes("jubilado") || text.includes("retraite")) {
      return langDict.greeting + langDict.senior;
    }
    if (text.includes("solar") || text.includes("roof") || text.includes("energy") || text.includes("बिजली") || text.includes("सौर") || text.includes("soles") || text.includes("panneau")) {
      return langDict.greeting + langDict.solar;
    }
    if (text.includes("business") || text.includes("startup") || text.includes("company") || text.includes("license") || text.includes("उद्यम") || text.includes("व्यापार") || text.includes("negocio") || text.includes("entreprise")) {
      return langDict.greeting + langDict.business;
    }
    if (text.includes("farm") || text.includes("crop") || text.includes("irrigation") || text.includes("agriculture") || text.includes("कृषि") || text.includes("किसान") || text.includes("agricultor") || text.includes("agricole")) {
      return langDict.greeting + langDict.farmer;
    }
    if (text.includes("passport") || text.includes("renew passport") || text.includes("पासपोर्ट") || text.includes("pasaporte") || text.includes("passeport")) {
      return langDict.greeting + langDict.passport;
    }
    if (text.includes("simplify") || text.includes("pursuant") || text.includes("section 4") || text.includes("provision act")) {
      return langDict.simplifierResponse;
    }
    
    return langDict.default;
  }

  // Local Grievance letter generator
  generateLocalGrievanceLetter(prompt, language) {
    const letters = {
      en: `### 📝 AI-Drafted Formal Grievance Letter

**To:**
The Municipal Commissioner / Ward Officer,
City Infrastructure and Civil Services Department.

**Subject:** Urgent Redressal Request Regarding Civic Infrastructure Malfunction

**Date:** [Insert Today's Date]

**Respected Sir/Madam,**

I am writing to draw your attention to a critical public safety issue in our neighborhood. There is an active infrastructure fault (detailed below) that requires immediate intervention by municipal workers.

**Issue Category:** General Civic Service Disruption
**Hazard Description:** The public assets are in a severe state of disrepair. This is posing a continuous safety risk, causing heavy traffic bottlenecks, and causing distress to residents.
**Location Reference:** [Specify Street Name / Nearest Landmark]

This issue has persisted for several days without action. I kindly request your department to dispatch a work crew to evaluate and repair this hazard immediately before it leads to serious injury or property damage.

Thank you for your time and prompt attention.

**Sincerely,**
[Resident's Name]
[Contact Number]`,
      
      hi: `### 📝 AI द्वारा तैयार किया गया औपचारिक शिकायत पत्र

**सेवा में,**
नगर आयुक्त / वार्ड अधिकारी,
नगर अवसंरचना और नागरिक सेवा विभाग।

**विषय:** नागरिक अवसंरचना खराबी के संबंध में तत्काल समाधान अनुरोध

**दिनांक:** [आज की तारीख डालें]

**आदरणीय महोदय / महोदया,**

मैं हमारे पड़ोस में एक गंभीर सार्वजनिक सुरक्षा मुद्दे की ओर आपका ध्यान आकर्षित करने के लिए लिख रहा हूँ। हमारे इलाके में बुनियादी ढांचे में एक गंभीर खराबी है (जिसका विवरण नीचे दिया गया है) जिसके लिए नगरपालिका कर्मियों द्वारा तत्काल हस्तक्षेप की आवश्यकता है।

**मुद्दे की श्रेणी:** सामान्य नागरिक सेवा व्यवधान
**खतरे का विवरण:** सार्वजनिक संपत्ति गंभीर रूप से क्षतिग्रस्त है। यह निरंतर सुरक्षा जोखिम पैदा कर रहा है, भारी ट्रैफिक जाम का कारण बन रहा है, और निवासियों को परेशानी में डाल रहा है।
**स्थान का संदर्भ:** [सड़क का नाम / निकटतम लैंडमार्क निर्दिष्ट करें]

यह समस्या कई दिनों से बिना किसी कार्रवाई के बनी हुई है। मैं आपसे अनुरोध करता हूँ कि आपका विभाग इस खतरे का मूल्यांकन करने और तत्काल मरम्मत करने के लिए एक कार्य दल भेजे, इससे पहले कि कोई बड़ी दुर्घटना या क्षति हो।

आपके समय और त्वरित ध्यान के लिए धन्यवाद।

**भवदीय,**
[नागरिक का नाम]
[संपर्क नंबर]`,
      
      es: `### 📝 Carta de Queja Formal Redactada por IA

**Para:**
El Comisionado Municipal / Oficial de Distrito,
Departamento de Infraestructura Urbana y Servicios Civiles.

**Asunto:** Solicitud Urgente de Reparación por Falla en la Infraestructura Civil

**Fecha:** [Insertar fecha de hoy]

**Estimado(a) Director(a),**

Le escribo para llamar su atención sobre un problema crítico de seguridad pública en nuestro vecindario. Existe una falla activa en la infraestructura (detallada a continuación) que requiere la intervención inmediata del personal municipal.

**Categoría del Problema:** Interrupción del Servicio Civil General
**Descripción del Peligro:** Los activos públicos se encuentran en un estado grave de deterioro. Esto representa un riesgo continuo para la seguridad, genera congestión vial y causa malestar entre los vecinos.
**Referencia de Ubicación:** [Especificar nombre de la calle / referencia más cercana]

Este problema ha persistido durante varios días sin ninguna acción de reparación. Solicito formalmente que su departamento despache una cuadrilla de trabajo para evaluar y reparar este peligro con urgencia, antes de que cause lesiones personales o daños materiales.

Agradeciendo de antemano su atención y pronta respuesta.

**Atentamente,**
[Nombre del Residente]
[Número de Contacto]`,
      
      fr: `### 📝 Lettre de Réclamation Officielle Rédigée par l'IA

**À l'attention de :**
Monsieur le Directeur des Services Techniques Municipaux,
Direction de la Voirie et des Services Civiques.

**Objet :** Demande de réparation urgente pour dysfonctionnement des infrastructures publiques

**Date :** [Indiquer la date du jour]

**Madame, Monsieur le Directeur,**

Par la présente, je souhaite appeler votre attention sur un problème critique de sécurité publique au sein de notre quartier. Un défaut majeur sur l'espace public (détaillé ci-après) nécessite l'intervention rapide de vos agents.

**Catégorie du Signalement :** Dysfonctionnement des Infrastructures Publiques
**Description de l'Anomalie :** L'équipement public est fortement dégradé. Cela crée un danger permanent pour les piétons, perturbe le trafic local, et pénalise le quotidien des résidents.
**Localisation :** [Préciser la rue ou le point de repère]

Ce désagrément persiste depuis plusieurs jours sans intervention. Je sollicite donc de vos services l'envoi d'une équipe technique pour évaluer la situation et procéder aux réparations nécessaires avant qu'un accident corporel ou matériel ne survienne.

En vous remerciant pour l'attention que vous porterez à cette demande, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

**Cordialement,**
[Nom de l'Usager]
[Numéro de Téléphone]`
    };

    return letters[language] || letters.en;
  }
}

// Export object if node environment is active, otherwise make it global window attribute
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CivicAIEngine;
} else {
  window.CivicAIEngine = CivicAIEngine;
}
