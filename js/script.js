"use strict";

const translations = {
  "A considered source for Korean beauty.":"Një burim i kuruar për bukurinë koreane.",
  "Rice + Alpha-Arbutin · 30 ml":"Oriz + Alpha-Arbutin · 30 ml", "Centella Asiatica · 100 ml":"Centella Asiatica · 100 ml", "Hydration Cream · 80 ml":"Krem hidratues · 80 ml", "Mucin Power Essence · 100 ml":"Esencë me mucinë · 100 ml", "Heartleaf Extract · 250 ml":"Ekstrakt Houttuynia Cordata · 250 ml", "Hyaluronic Acid · 50 ml":"Acid hialuronik · 50 ml", "Carton of 24":"Kuti me 24 copë", "Carton of 18":"Kuti me 18 copë", "Carton of 20":"Kuti me 20 copë", "from €11.80":"nga €11.80", "from €15.40":"nga €15.40", "from €15.20":"nga €15.20", "from €14.50":"nga €14.50", "from €13.20":"nga €13.20", "from €12.60":"nga €12.60",
  "Illustrated Korean skincare bottles arranged with botanical leaves":"Ilustrim i produkteve koreane për lëkurën, të vendosura mes gjetheve botanike", "Amber serum bottle with a dropper":"Shishe serumi ngjyrë qelibari me pipetë", "Minimal skincare bottles in a warm studio setting":"Shishe minimaliste për kujdesin e lëkurës në një studio me tone të ngrohta", "A botanical-inspired Korean skincare serum":"Serum korean për kujdesin e lëkurës me frymëzim botanik", "Amber glass serum bottle with pipette":"Shishe serumi prej qelqi qelibari me pipetë", "Centella skincare ampoule among botanical leaves":"Ampulë me Centella mes gjetheve botanike", "A hydrating cream jar styled in a warm skincare still life":"Kavanoz kremi hidratues në një kompozim me tone të ngrohta", "Clear essence bottle with a dropper cap":"Shishe esence e tejdukshme me pipetë", "Soothing toner bottle with leafy botanical accents":"Shishe toniku qetësues me gjethe botanike", "Hydrating serum bottle with a pale botanical backdrop":"Shishe serumi hidratues me sfond të çelët botanik",
  "THE GLOW KONTOR PORTFOLIO / CONCEPT":"PORTOFOLI GLOW KONTOR / KONCEPT",
  "Beauty":"Bukuria", "with a":"me një", "point of view.":"këndvështrim të veçantë.",
  "Four distinct":"Katër qasje", "approaches to care.":"të veçanta ndaj kujdesit.",
  "Moru Atelier, Sori Skinworks, Namu Ritual and Bada Formulary are fictional brands created for this academic project. They do not represent real partnerships, certifications or distribution agreements.":"Moru Atelier, Sori Skinworks, Namu Ritual dhe Bada Formulary janë marka fiktive të krijuara për këtë projekt akademik. Ato nuk përfaqësojnë partneritete, certifikime apo marrëveshje reale shpërndarjeje.",
  "A gentle, comfort-first concept built around barrier care, replenishing moisture and simple daily routines.":"Një koncept i butë, i përqendruar te rehatia, kujdesi për barrierën e lëkurës, hidratimi dhe rutinat e thjeshta ditore.",
  "A bright, easy-to-understand range concept focused on even-looking tone, lightweight layers and everyday glow.":"Një linjë e freskët dhe e kuptueshme, e përqendruar te toni i njëtrajtshëm, shtresat e lehta dhe shkëlqimi i përditshëm.",
  "A plant-inspired concept for cleansing and hydration, with an emphasis on calm textures and uncomplicated steps.":"Një koncept me frymëzim bimor për pastrim dhe hidratim, me tekstura qetësuese dhe hapa të thjeshtë.",
  "A fresh, water-light skincare concept for customers who want comfortable hydration and a clean-feeling finish.":"Një koncept i freskët, me tekstura të lehta si uji, për ata që kërkojnë hidratim të rehatshëm dhe përfundim të pastër.",
  "A retailer-minded edit":"Një përzgjedhje e menduar për shitësit", "A better fit for":"Zgjedhja e duhur për", "thoughtful shelves.":"rafte të kuruara.",
  "The portfolio is designed as a clear concept for retailers who want a distinctive Korean skincare offer without making the assortment difficult to navigate.":"Portofoli është konceptuar për shitësit që kërkojnë një ofertë të veçantë koreane për kujdesin e lëkurës, me një përzgjedhje të lehtë për t'u kuptuar.",
  "Different skincare focuses for complementary routines":"Fokuse të ndryshme për rutina plotësuese", "Easy-to-share product stories for customer conversations":"Histori produktesh të qarta për bisedat me klientët", "Room to shape an assortment around your store":"Mundësi për të krijuar një përzgjedhje sipas dyqanit tuaj", "Portfolio principles":"Parimet e portofolit",
  "For retailers and beauty professionals":"Për shitësit dhe profesionistët e bukurisë", "Let’s talk about":"Le të flasim për", "your next edit.":"përzgjedhjen tuaj të radhës.", "Explore retailer services →":"Shiko shërbimet për shitësit →", "Fictional academic concept. The enquiry form is a local demonstration.":"Koncept fiktiv akademik. Formulari i kërkesës është vetëm demonstrim lokal.",
  "Wholesale, with a human touch":"Tregti me shumicë, me qasje njerëzore", "Glow Kontor is a fictional B2B distribution concept connecting Korean skincare ideas with European retailers through considered sourcing, wholesale supply and practical market support.":"Glow Kontor është një koncept fiktiv shpërndarjeje B2B që lidh produktet koreane për kujdesin e lëkurës me shitësit evropianë përmes furnizimit të menduar me shumicë dhe mbështetjes praktike në treg.", "How it works →":"Si funksionon →", "Built around your business.":"Ndërtuar rreth biznesit tuaj.", "Designed for thoughtful retail.":"Krijuar për shitje të kujdesshme.", "What partnership can include":"Çfarë mund të përfshijë partneriteti", "Four ways to":"Katër mënyra për", "move forward.":"të ecur përpara.",
  "A considered service model for brands exploring the European retail landscape and shops building a distinctive skincare offer.":"Një model shërbimi për markat që eksplorojnë tregun evropian dhe dyqanet që krijojnë një ofertë të veçantë për kujdesin e lëkurës.", "BRAND PARTNERS":"PARTNERË MARKASH", "RETAIL SUPPLY":"FURNIZIM PËR SHITJE", "STORE PARTNERS":"PARTNERË DYQANESH", "LOCAL CONTEXT":"KONTEKST VENDOR", "Brand Distribution":"Shpërndarja e markave", "A concept for connecting selected Korean skincare labels with relevant retail channels and introducing their product stories to new audiences.":"Një koncept që lidh markat koreane të përzgjedhura me kanalet e duhura të shitjes dhe prezanton produktet e tyre te klientë të rinj.", "Explore the portfolio":"Shiko portofolin", "Wholesale Supply":"Furnizim me shumicë", "Wholesale assortment planning built around clear product information, practical pack formats and a conversation about availability.":"Planifikim i përzgjedhjes me shumicë, me informacion të qartë, formate praktike paketimi dhe komunikim për disponueshmërinë.", "View the collection":"Shiko koleksionin", "Retailer Support":"Mbështetje për shitësit", "Thoughtful guidance on category fit, product selection and the details that help teams present a skincare range with confidence.":"Këshillim për përshtatjen e kategorive, përzgjedhjen e produkteve dhe mënyrën si ekipet mund t'i prezantojnë me siguri.", "Tell us about your store":"Na tregoni për dyqanin tuaj", "Market Development":"Zhvillimi i tregut", "A collaborative approach to introducing Korean beauty to local customers through relevant assortment ideas and clear brand storytelling.":"Një qasje bashkëpunuese për prezantimin e bukurisë koreane te klientët vendas, përmes përzgjedhjeve të përshtatshme dhe komunikimit të qartë të markës.", "Start a conversation":"Nisni një bisedë",
  "The partnership process":"Procesi i partneritetit", "Start with a":"Niseni me një", "good conversation.":"bisedë të mirë.", "Every retail business has a different point of view. The concept process keeps the first steps straightforward and makes space to understand what would be useful for you.":"Çdo biznes shitjeje ka këndvështrimin e vet. Procesi konceptual i bën hapat e parë të thjeshtë dhe na ndihmon të kuptojmë çfarë ju nevojitet.", "Share your business profile":"Na tregoni për biznesin tuaj", "Tell us about your store, customer and the market you serve.":"Na tregoni për dyqanin, klientët dhe tregun ku veproni.", "Discover a suitable assortment":"Zbuloni përzgjedhjen e duhur", "Review the fictional portfolio and identify categories that fit your offer.":"Shqyrtoni portofolin fiktiv dhe gjeni kategoritë që i përshtaten ofertës suaj.", "Discuss wholesale needs":"Diskutoni nevojat për furnizim", "Outline questions about product mix, pack formats and availability.":"Parashtroni pyetje për përzgjedhjen, paketimin dhe disponueshmërinë.", "Plan the next steps":"Planifikoni hapat e ardhshëm", "Shape a considered route from product discovery to a retail-ready story.":"Përcaktoni rrugën nga zbulimi i produktit deri te prezantimi i tij në dyqan.", "This is an academic project concept. It does not represent a live distribution service or agreement.":"Ky është koncept i një projekti akademik. Nuk përfaqëson shërbim aktiv shpërndarjeje apo marrëveshje.",
  "Designed for retailers":"Krijuar për shitësit", "A useful partner":"Një partner i dobishëm", "for the details.":"për hollësitë.", "The imagined Glow Kontor model is built to make a Korean skincare assortment easier to understand, select and introduce.":"Modeli konceptual Glow Kontor synon ta bëjë më të lehtë kuptimin, përzgjedhjen dhe prezantimin e produkteve koreane për lëkurën.", "Distinct product stories":"Histori të veçanta produktesh", "A portfolio with clear points of difference gives your team more ways to help customers explore.":"Një portofol me dallime të qarta i jep ekipit tuaj më shumë mënyra për të orientuar klientët.", "More considered selection":"Përzgjedhje më e menduar", "Category guidance can help you shape a range around your shop’s identity and customer needs.":"Udhëzimet për kategoritë ju ndihmojnë të krijoni një linjë sipas identitetit të dyqanit dhe nevojave të klientëve.", "One conversation to begin":"Një bisedë për të nisur", "Bring product and market questions together in a single enquiry and decide what you want to explore next.":"Përmblidhni pyetjet për produktet dhe tregun në një kërkesë dhe vendosni çfarë dëshironi të shqyrtoni më tej.", "Your next step":"Hapi juaj i radhës", "Let’s build a":"Le të krijojmë një", "thoughtful offer.":"ofertë të menduar.", "Browse collection →":"Shfleto koleksionin →", "Fictional academic concept. The enquiry form is a local demonstration and sends no data.":"Koncept fiktiv akademik. Formulari është demonstrim lokal dhe nuk dërgon të dhëna.",
  "For retailers & beauty professionals":"Për shitësit dhe profesionistët e bukurisë", "A thoughtful first step.":"Një hap i parë i menduar.", "Tell us about your business and what you are looking for. This demo form will show a summary on this page; it does not send or store your information.":"Na tregoni për biznesin tuaj dhe çfarë kërkoni. Ky formular demonstrues do të shfaqë një përmbledhje në këtë faqe; të dhënat tuaja nuk dërgohen apo ruhen.", "Trade access enquiry":"Kërkesë për akses tregtar", "Good products.":"Produkte cilësore.", "Made simpler.":"Më të thjeshta.", "Share a few details so we can shape a useful conversation around your business.":"Ndani disa hollësi që të mund të zhvillojmë një bisedë të dobishme për biznesin tuaj.", "Company name":"Emri i kompanisë", "Business email":"Email-i i biznesit", "Business type":"Lloji i biznesit", "Choose an option":"Zgjidhni një mundësi", "Independent retailer":"Shitës i pavarur", "Online store":"Dyqan online", "Beauty professional":"Profesionist/e i/e bukurisë", "Brand partner":"Partner marke", "Other business":"Biznes tjetër", "What are you looking for?":"Çfarë po kërkoni?", "Tell us about your store, market or product interests.":"Na tregoni për dyqanin, tregun ose interesat tuaja për produktet.", "Review enquiry ↗":"Shqyrto kërkesën ↗", "All fields are required. This is a front-end project demonstration.":"Të gjitha fushat janë të detyrueshme. Ky është demonstrim i ndërfaqes.",
  "Skip to content":"Kalo te përmbajtja", "Curated in Korea · Shipped from Germany · EU & UK ready":"Përzgjedhur në Kore · Dërguar nga Gjermania · Gati për BE dhe MB", "Let’s talk ↗":"Le të flasim ↗", "Explore products ↗":"Shfleto produktet ↗", "Glow Kontor home":"Faqja kryesore e Glow Kontor", "Open navigation":"Hap navigimin", "Close navigation":"Mbyll navigimin", "Main navigation":"Navigimi kryesor", "Home":"Kryefaqja", "Collection":"Koleksioni", "Brands":"Markat", "Services":"Shërbimet", "Trade registration":"Regjistrimi për tregti", "Trade access ↗":"Akses për tregtarë ↗", "Trade access":"Akses për tregtarë", "The best of K-beauty.":"Më e mira e K-beauty.", "Ready for your market.":"Gati për tregun tuaj.", "Korean beauty, thoughtfully sourced":"Bukuria koreane, e përzgjedhur me kujdes", "We bring sought-after Korean skincare to European retailers with the care, compliance and local know-how to help it thrive.":"U ofrojmë shitësve evropianë produkte koreane të kujdesit për lëkurën, me kujdes, përputhshmëri dhe njohuri vendore që ndihmojnë biznesin të lulëzojë.", "Explore the collection ↗":"Shfleto koleksionin ↗", "Become a stockist →":"Bëhuni partner shitjeje →", "Curated in Seoul.":"Përzgjedhur në Seul.", "Considered for Europe.":"Menduar për Evropën.", "Beauty":"Bukuria", "in good":"në shoqëri të", "company.":"mirë.", "THE K-BEAUTY EDIT / SEOUL TO EUROPE":"PËRZGJEDHJA K-BEAUTY / NGA SEULI NË EVROPË", "Fresh from our shelves · No. 01":"Të sapoardhura · Nr. 01", "The Edit":"Përzgjedhja", "Considered formulas and enduring favourites, ready to meet their next audience.":"Formula të zgjedhura dhe të preferuara prej kohësh, gati për t'u njohur me klientë të rinj.", "Rice + Alpha-Arbutin · 30 ml":"Oriz + Alpha-Arbutin · 30 ml", "Centella Asiatica · 100 ml":"Centella Asiatica · 100 ml", "Deep hydration · 80 ml":"Hidratim i thellë · 80 ml", "Good things, freshly restocked.":"Produkte të mira, sapo të rimbushura.", "See the full collection ↗":"Shiko koleksionin e plotë ↗", "For thoughtful retailers":"Për shitës të kujdesshëm", "A good source.":"Një burim i besueshëm.", "A clear way forward.":"Një rrugë e qartë përpara.", "Explore a carefully selected Korean skincare portfolio and connect with a wholesale partner who understands the details of your market.":"Zbuloni një përzgjedhje të kujdesshme të produkteve koreane për lëkurën dhe gjeni një partner shumice që njeh hollësitë e tregut tuaj.", "Curated Korean skincare brands":"Marka koreane të përzgjedhura për kujdesin e lëkurës", "Trade information for retail partners":"Informacion tregtar për partnerët e shitjes", "Market support across Europe":"Mbështetje për tregun në mbarë Evropën", "Start a trade conversation ↗":"Nisni një bisedë tregtare ↗",
  "A considered source for Korean beauty.":"Një burim i përzgjedhur për bukurinë koreane.", "Curated in Korea. Shipped from Germany.":"Përzgjedhur në Kore. Dërguar nga Gjermania.", "EU & UK distribution · Germany":"Shpërndarje në BE dhe MB · Gjermani", "Discover":"Zbuloni", "Trade registration":"Regjistrimi për tregti", "A good place to begin":"Një vend i mirë për të nisur", "Get in touch ↗":"Na kontaktoni ↗", "© 2026 Glow Kontor · Fictional university project":"© 2026 Glow Kontor · Projekt universitar fiktiv", "Beauty, with good business in mind.":"Bukuri, me biznes të menduar mirë.",
  "Our considered collection":"Koleksioni ynë i përzgjedhur", "Good skin days,":"Ditë me lëkurë të bukur,", "good business.":"biznes i mbarë.", "A selection of Korean skincare favourites for retailers and beauty professionals.":"Një përzgjedhje e produkteve koreane të preferuara për kujdesin e lëkurës, për shitësit dhe profesionistët e bukurisë.", "The collection":"Koleksioni", "Trade pricing and availability shared with registered partners.":"Çmimet tregtare dhe disponueshmëria u jepen partnerëve të regjistruar.", "Search by product name":"Kërko sipas emrit të produktit", "Try “serum”":"Provo “serum”", "Show all":"Shfaq të gjitha", "Showing 6 products":"Po shfaqen 6 produkte", "Carton of 24":"Kuti me 24 copë", "Carton of 18":"Kuti me 18 copë", "Carton of 20":"Kuti me 20 copë", "/ unit":"/ copë", "♡ Add to favourites":"♡ Shto te të preferuarat", "No products match that title. Try another search or choose “Show all”.":"Nuk u gjetën produkte me këtë emër. Provo një kërkim tjetër ose zgjidh “Shfaq të gjitha”.", "Your favourites":"Të preferuarat tuaja", "Your list is empty. Add a product above to keep it close.":"Lista juaj është bosh. Shtoni një produkt më sipër për ta ruajtur.",
  "A fictional portfolio concept":"Një koncept fiktiv portofoli", "Good brands.":"Marka të mira.", "Considered stories.":"Histori të menduara me kujdes.", "Glow Kontor imagines a thoughtful edit of Korean skincare for independent retailers: clear product stories, complementary routines and room for discovery.":"Glow Kontor paraqet një përzgjedhje të menduar të produkteve koreane për shitës të pavarur: histori të qarta produktesh, rutina plotësuese dhe hapësirë për zbulime.", "Trade registration ↗":"Regjistrimi për tregti ↗", "Academic concept only.":"Vetëm koncept akademik.", "These brands are fictional.":"Këto marka janë fiktive.", "The Glow Kontor portfolio":"Portofoli Glow Kontor", "Four distinct":"Katër qasje", "approaches to care.":"të veçanta ndaj kujdesit.", "Each concept brand has its own focus, while sitting naturally within a considered Korean skincare assortment.":"Çdo markë konceptuale ka fokusin e vet dhe përshtatet natyrshëm në një përzgjedhje të menduar të produkteve koreane për lëkurën.", "BARRIER COMFORT":"KUJDES PËR BARRIERËN", "DAILY RADIANCE":"SHKËLQIM I PËRDITSHËM", "BOTANICAL RITUALS":"RITUALE BOTANIKE", "LIGHTWEIGHT HYDRATION":"HIDRATIM I LEHTË", "A gentle, comfort-first concept built around barrier care, replenishing moisture and simple daily routines.":"Një koncept i butë, i përqendruar te rehatia, kujdesi për barrierën e lëkurës, hidratimi dhe rutinat e thjeshta ditore.", "A bright, easy-to-understand range concept focused on even-looking tone, lightweight layers and everyday glow.":"Një linjë e freskët dhe e kuptueshme, e përqendruar te toni i njëtrajtshëm, shtresat e lehta dhe shkëlqimi i përditshëm.", "A plant-inspired concept for cleansing and hydration, with an emphasis on calm textures and uncomplicated steps.":"Një koncept me frymëzim bimor për pastrim dhe hidratim, me tekstura qetësuese dhe hapa të thjeshtë.", "A fresh, water-light skincare concept for customers who want comfortable hydration and a clean-feeling finish.":"Një koncept i freskët, me tekstura të lehta si uji, për ata që kërkojnë hidratim të rehatshëm dhe përfundim të pastër.", "Explore the collection":"Shfleto koleksionin", "A retailer-minded edit":"Një përzgjedhje e menduar për shitësit", "A better fit for":"Zgjedhja e duhur për", "thoughtful shelves.":"rafte të kuruara.", "The portfolio is designed as a clear concept for retailers who want a distinctive Korean skincare offer without making the assortment difficult to navigate.":"Portofoli është konceptuar për shitësit që kërkojnë një ofertë të veçantë koreane për kujdesin e lëkurës, me një përzgjedhje të lehtë për t'u kuptuar.", "Different skincare focuses for complementary routines":"Fokuse të ndryshme për rutina plotësuese", "Easy-to-share product stories for customer conversations":"Histori produktesh të qarta për bisedat me klientët", "Room to shape an assortment around your store":"Mundësi për të krijuar një përzgjedhje sipas dyqanit tuaj", "Clear category roles":"Kategori me role të qarta", "Distinct brand identities":"Identitete të veçanta markash", "Retail-first storytelling":"Komunikim i menduar për shitjen me pakicë", "For retailers and beauty professionals":"Për shitësit dhe profesionistët e bukurisë", "Let’s talk about":"Le të flasim për", "your next edit.":"përzgjedhjen tuaj të radhës.", "Explore retailer services →":"Shiko shërbimet për shitësit →", "Fictional academic concept. The enquiry form is a local demonstration.":"Koncept fiktiv akademik. Formulari i kërkesës është vetëm demonstrim lokal.",
  "Wholesale, with a human touch":"Tregti me shumicë, me qasje njerëzore", "Good products.":"Produkte cilësore.", "Clear partnership.":"Partneritet i qartë.", "Glow Kontor is a fictional B2B distribution concept connecting Korean skincare ideas with European retailers through considered sourcing, wholesale supply and practical market support.":"Glow Kontor është një koncept fiktiv shpërndarjeje B2B që lidh produktet koreane të kujdesit për lëkurën me shitësit evropianë përmes furnizimit të menduar me shumicë dhe mbështetjes praktike në treg.", "How it works →":"Si funksionon →", "Built around your business.":"Ndërtuar rreth biznesit tuaj.", "Designed for thoughtful retail.":"Krijuar për shitje të kujdesshme.", "What partnership can include":"Çfarë mund të përfshijë partneriteti", "Four ways to":"Katër mënyra për", "move forward.":"të ecur përpara.", "A considered service model for brands exploring the European retail landscape and shops building a distinctive skincare offer.":"Një model shërbimi për markat që eksplorojnë tregun evropian dhe dyqanet që krijojnë një ofertë të veçantë për kujdesin e lëkurës.", "BRAND PARTNERS":"PARTNERË MARKASH", "RETAIL SUPPLY":"FURNIZIM PËR SHITJE", "STORE PARTNERS":"PARTNERË DYQANESH", "LOCAL CONTEXT":"KONTEKST VENDOR", "Brand Distribution":"Shpërndarja e markave", "A concept for connecting selected Korean skincare labels with relevant retail channels and introducing their product stories to new audiences.":"Një koncept që lidh markat koreane të përzgjedhura me kanalet e duhura të shitjes dhe prezanton produktet e tyre te klientë të rinj.", "Explore the portfolio":"Shiko portofolin", "Wholesale Supply":"Furnizim me shumicë", "Wholesale assortment planning built around clear product information, practical pack formats and a conversation about availability.":"Planifikim i përzgjedhjes me shumicë, me informacion të qartë, formate praktike paketimi dhe komunikim për disponueshmërinë.", "View the collection":"Shiko koleksionin", "Retailer Support":"Mbështetje për shitësit", "Thoughtful guidance on category fit, product selection and the details that help teams present a skincare range with confidence.":"Këshillim për përshtatjen e kategorive, përzgjedhjen e produkteve dhe mënyrën si ekipet mund t'i prezantojnë me siguri.", "Tell us about your store":"Na tregoni për dyqanin tuaj", "Market Development":"Zhvillimi i tregut", "A collaborative approach to introducing Korean beauty to local customers through relevant assortment ideas and clear brand storytelling.":"Një qasje bashkëpunuese për prezantimin e bukurisë koreane te klientët vendas, përmes përzgjedhjeve të përshtatshme dhe komunikimit të qartë të markës.", "Start a conversation":"Nisni një bisedë", "The partnership process":"Procesi i partneritetit", "Start with a":"Niseni me një", "good conversation.":"bisedë të mirë.", "Every retail business has a different point of view. The concept process keeps the first steps straightforward and makes space to understand what would be useful for you.":"Çdo biznes shitjeje ka këndvështrimin e vet. Procesi konceptual i bën hapat e parë të thjeshtë dhe na ndihmon të kuptojmë çfarë ju nevojitet.", "Share your business profile":"Na tregoni për biznesin tuaj", "Tell us about your store, customer and the market you serve.":"Na tregoni për dyqanin, klientët dhe tregun ku veproni.", "Discover a suitable assortment":"Zbuloni përzgjedhjen e duhur", "Review the fictional portfolio and identify categories that fit your offer.":"Shqyrtoni portofolin fiktiv dhe gjeni kategoritë që i përshtaten ofertës suaj.", "Discuss wholesale needs":"Diskutoni nevojat për furnizim", "Outline questions about product mix, pack formats and availability.":"Parashtroni pyetje për përzgjedhjen, paketimin dhe disponueshmërinë.", "Plan the next steps":"Planifikoni hapat e ardhshëm", "Shape a considered route from product discovery to a retail-ready story.":"Përcaktoni rrugën nga zbulimi i produktit deri te prezantimi i tij në dyqan.", "This is an academic project concept. It does not represent a live distribution service or agreement.":"Ky është koncept i një projekti akademik. Nuk përfaqëson shërbim aktiv shpërndarjeje apo marrëveshje.", "Designed for retailers":"Krijuar për shitësit", "A useful partner":"Një partner i dobishëm", "for the details.":"për hollësitë.", "The imagined Glow Kontor model is built to make a Korean skincare assortment easier to understand, select and introduce.":"Modeli konceptual Glow Kontor synon ta bëjë më të lehtë kuptimin, përzgjedhjen dhe prezantimin e produkteve koreane për lëkurën.", "Distinct product stories":"Histori të veçanta produktesh", "A portfolio with clear points of difference gives your team more ways to help customers explore.":"Një portofol me dallime të qarta i jep ekipit tuaj më shumë mënyra për të orientuar klientët.", "More considered selection":"Përzgjedhje më e menduar", "Category guidance can help you shape a range around your shop’s identity and customer needs.":"Udhëzimet për kategoritë ju ndihmojnë të krijoni një linjë sipas identitetit të dyqanit dhe nevojave të klientëve.", "One conversation to begin":"Një bisedë për të nisur", "Bring product and market questions together in a single enquiry and decide what you want to explore next.":"Përmblidhni pyetjet për produktet dhe tregun në një kërkesë dhe vendosni çfarë dëshironi të shqyrtoni më tej.", "Your next step":"Hapi juaj i radhës", "Let’s build a":"Le të krijojmë një", "thoughtful offer.":"ofertë të menduar.", "Browse collection →":"Shfleto koleksionin →", "Fictional academic concept. The enquiry form is a local demonstration and sends no data.":"Koncept fiktiv akademik. Formulari është demonstrim lokal dhe nuk dërgon të dhëna.",
  "For retailers & beauty professionals":"Për shitësit dhe profesionistët e bukurisë", "A thoughtful first step.":"Një hap i parë i menduar.", "Tell us about your business and what you are looking for. This demo form will show a summary on this page; it does not send or store your information.":"Na tregoni për biznesin tuaj dhe çfarë kërkoni. Ky formular demonstrues do të shfaqë një përmbledhje në këtë faqe; të dhënat tuaja nuk dërgohen apo ruhen.", "Trade access enquiry":"Kërkesë për akses tregtar", "Good products.":"Produkte cilësore.", "Made simpler.":"Më të thjeshta.", "Share a few details so we can shape a useful conversation around your business.":"Ndani disa hollësi që të mund të zhvillojmë një bisedë të dobishme për biznesin tuaj.", "Company name":"Emri i kompanisë", "Business email":"Email-i i biznesit", "Business type":"Lloji i biznesit", "Choose an option":"Zgjidhni një mundësi", "Independent retailer":"Shitës i pavarur", "Online store":"Dyqan online", "Beauty professional":"Profesionist/e i/e bukurisë", "Brand partner":"Partner marke", "Other business":"Biznes tjetër", "What are you looking for?":"Çfarë po kërkoni?", "Tell us about your store, market or product interests.":"Na tregoni për dyqanin, tregun ose interesat tuaja për produktet.", "Review enquiry ↗":"Shqyrto kërkesën ↗", "All fields are required. This is a front-end project demonstration.":"Të gjitha fushat janë të detyrueshme. Ky është demonstrim i ndërfaqes.",
};

translations["Korean skincare,"] = "Kujdes korean për lëkurën,";
translations["with its own point of view."] = "me këndvështrimin e vet.";
translations["Six established names, each with a distinct approach to everyday care. Open a brand to explore its story, signature ingredients and familiar formulas."] = "Gjashtë marka të njohura, secila me qasjen e vet ndaj kujdesit të përditshëm. Hapni një markë për të zbuluar historinë, përbërësit karakteristikë dhe produktet e saj të njohura.";
translations["Six names."] = "Gjashtë emra.";
translations["Many ways to care."] = "Shumë mënyra për t'u kujdesur.";
translations["Selected for the breadth of their skincare ranges and the clarity of their individual identities."] = "Të përzgjedhura për gamën e gjerë të produkteve dhe identitetin e veçantë të secilës.";

translations["Beauty of Joseon Glow Deep Serum with Rice and Alpha-Arbutin, 30 ml"] = "Serumi Glow Deep i Beauty of Joseon me oriz dhe Alpha-Arbutin, 30 ml";
translations["SKIN1004 Madagascar Centella Ampoule, 100 ml glass dropper bottle"] = "Ampula Madagascar Centella e SKIN1004, shishe qelqi 100 ml me pipetë";
translations["Round Lab 1025 Dokdo Cream, 80 ml moisturizer jar"] = "Kremi 1025 Dokdo i Round Lab, kavanoz hidratues 80 ml";
translations["COSRX Advanced Snail 96 Mucin Power Essence, 100 ml bottle"] = "Esenca COSRX Advanced Snail 96 Mucin Power, shishe 100 ml";
translations["Anua Heartleaf 77 Soothing Toner, 250 ml bottle"] = "Toniku qetësues Anua Heartleaf 77, shishe 250 ml";
translations["Torriden DIVE IN Low Molecular Hyaluronic Acid Serum, 50 ml dropper bottle"] = "Serumi Torriden DIVE IN me acid hialuronik me peshë të ulët molekulare, shishe 50 ml me pipetë";
translations["Beauty of Joseon Glow Deep Serum with Rice and Alpha-Arbutin, 30 ml, matching the product name shown in the original illustration"] = "Serumi Glow Deep i Beauty of Joseon me oriz dhe Alpha-Arbutin, 30 ml, që përputhet me emrin e produktit në ilustrimin origjinal";
translations["Illustrated botanical skincare bottles representing the fictional Sori Skinworks concept"] = "Ilustrim i produkteve botanike për kujdesin e lëkurës që paraqet konceptin fiktiv Sori Skinworks";
translations["Illustrated Korean skincare bottles among leaves for the fictional Namu Ritual concept"] = "Ilustrim i produkteve koreane për kujdesin e lëkurës mes gjetheve për konceptin fiktiv Namu Ritual";
translations["Illustrated skincare bottles and botanical leaves for the fictional Moru Atelier concept"] = "Ilustrim i produkteve për kujdesin e lëkurës dhe gjetheve botanike për konceptin fiktiv Moru Atelier";
translations["Illustrated skincare bottles and botanical leaves for the fictional Bada Formulary concept"] = "Ilustrim i produkteve për kujdesin e lëkurës dhe gjetheve botanike për konceptin fiktiv Bada Formulary";
translations["Studio photograph of green and cream skincare bottles among botanical leaves"] = "Fotografi në studio e shisheve të gjelbra dhe krem mes gjetheve botanike";
translations["User-provided Glow Deep Serum advertisement showing an amber serum bottle and botanical leaves"] = "Reklamë e dhënë nga përdoruesi për Glow Deep Serum, me një shishe serumi ngjyrë qelibari dhe gjethe botanike";

const locale = sessionStorage.getItem("glowkontor-language") === "sq" ? "sq" : "en";
function applyLanguage(language) {
  const sq = language === "sq";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    node.__englishText ||= node.nodeValue;
    const english = node.__englishText.trim();
    if (!english || !translations[english]) continue;
    node.nodeValue = sq ? node.__englishText.replace(english, translations[english]) : node.__englishText;
  }
  document.querySelectorAll("[placeholder]").forEach((el) => {
    el.__englishPlaceholder ||= el.placeholder;
    if (sq && translations[el.__englishPlaceholder]) el.placeholder = translations[el.__englishPlaceholder];
    if (!sq) el.placeholder = el.__englishPlaceholder;
  });
  document.querySelectorAll("[aria-label],img[alt]").forEach((el) => {
    const key = el.hasAttribute("aria-label") ? "ariaLabel" : "alt";
    const attr = key === "ariaLabel" ? "aria-label" : "alt";
    el.__englishLabel ||= el.getAttribute(attr);
    if (sq && translations[el.__englishLabel]) el.setAttribute(attr, translations[el.__englishLabel]);
    if (!sq) el.setAttribute(attr, el.__englishLabel);
  });
  const titles = {"index.html":["Glow Kontor — Korean Beauty Wholesale, Considered","Glow Kontor — Produkte koreane bukurie me shumicë"],"collection.html":["The Collection — Glow Kontor","Koleksioni — Glow Kontor"],"brands.html":["Our Brands | Glow Kontor Korean Skincare Wholesale","Markat tona | Glow Kontor"],"services.html":["Retailer Services | Glow Kontor Korean Skincare Wholesale","Shërbime për shitësit | Glow Kontor"],"trade-registration.html":["Trade Registration — Glow Kontor","Regjistrimi për tregti — Glow Kontor"]};
  const page = location.pathname.split("/").pop() || "index.html";
  if (titles[page]) document.title = titles[page][sq ? 1 : 0];
  const meta = document.querySelector('meta[name="description"]');
  if (meta) { meta.__englishDescription ||= meta.content; if (sq) meta.content = "Glow Kontor — përzgjedhje dhe shërbime me shumicë për produkte koreane të kujdesit për lëkurën."; else meta.content = meta.__englishDescription; }
  document.querySelectorAll("a[href*='.html']").forEach((link) => {
    const url = new URL(link.href, location.href);
    url.searchParams.delete("lang");
    if (sq) url.searchParams.set("lang", "sq");
    link.href = url.pathname.split("/").pop() + url.search;
  });
  document.dispatchEvent(new Event("glowkontor-language-change"));
}

function currentLanguage() { return document.documentElement.lang === "sq" ? "sq" : "en"; }
function localized(en, sq) { return currentLanguage() === "sq" ? sq : en; }
function addLanguageSwitcher() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const holder = document.createElement("div"); holder.className = "language-switcher"; holder.setAttribute("role", "group"); holder.setAttribute("aria-label", "Choose language");
  [["en","EN"],["sq","AL"]].forEach(([lang,label],i) => {
    if (i) { const separator = document.createElement("span"); separator.setAttribute("aria-hidden","true"); separator.textContent="|"; holder.append(separator); }
    const button = document.createElement("button"); button.type="button"; button.dataset.language=lang; button.textContent=label; button.setAttribute("aria-label",lang==="en"?"English":"Shqip");
    button.addEventListener("click",()=>{sessionStorage.setItem("glowkontor-language",lang);applyLanguage(lang);}); holder.append(button);
  });
  header.append(holder);
}

function initializeMobileNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (!menuButton || !primaryNav) return;

  function closeNavigation() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });
}

function initializeProductSearch() {
  const searchInput = document.querySelector("#product-search");
  const cards = Array.from(document.querySelectorAll(".product-card"));
  const emptyMessage = document.querySelector("#empty-results");
  const resultCount = document.querySelector("#result-count");
  const showAllButton = document.querySelector("#clear-search");

  if (!searchInput || cards.length === 0) return;

  function filterProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.productTitle || card.querySelector("h3")?.textContent || "";
      const matches = title.toLocaleLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
    if (resultCount) {
      resultCount.textContent = visibleCount === 1
        ? localized("Showing 1 product", "Po shfaqet 1 produkt")
        : localized(`Showing ${visibleCount} products`, `Po shfaqen ${visibleCount} produkte`);
    }
  }

  searchInput.addEventListener("input", filterProducts);
  document.addEventListener("glowkontor-language-change", filterProducts);

  if (showAllButton) {
    showAllButton.addEventListener("click", () => {
      searchInput.value = "";
      filterProducts();
      searchInput.focus();
    });
  }
}

function initializeFavorites() {
  const favoriteButtons = Array.from(document.querySelectorAll("[data-favorite]"));
  const favoriteCount = document.querySelector("#favorites-count");
  const favoriteList = document.querySelector("#favorites-list");
  const emptyMessage = document.querySelector("#favorites-empty");

  if (favoriteButtons.length === 0 || !favoriteCount || !favoriteList || !emptyMessage) return;

  const favorites = new Set();

  function renderFavorites() {
    favoriteCount.textContent = String(favorites.size);
    favoriteList.replaceChildren();

    favorites.forEach((productName) => {
      const item = document.createElement("li");
      const name = document.createElement("span");
      const removeButton = document.createElement("button");

      name.textContent = productName;
      removeButton.type = "button";
      removeButton.textContent = localized("Remove", "Hiq");
      removeButton.setAttribute("aria-label", localized(`Remove ${productName} from favourites`, `Hiq ${productName} nga të preferuarat`));
      removeButton.addEventListener("click", () => toggleFavorite(productName));
      item.append(name, removeButton);
      favoriteList.append(item);
    });

    const hasFavorites = favorites.size > 0;
    favoriteList.hidden = !hasFavorites;
    emptyMessage.hidden = hasFavorites;
  }

  document.addEventListener("glowkontor-language-change", () => {
    favoriteButtons.forEach((button) => {
      const active = button.getAttribute("aria-pressed") === "true";
      button.textContent = active ? localized("Remove from favourites", "Hiq nga të preferuarat") : localized("Add to favourites", "Shto te të preferuarat");
    });
    renderFavorites();
  });

  function toggleFavorite(productName) {
    if (!productName) return;

    if (favorites.has(productName)) favorites.delete(productName);
    else favorites.add(productName);

    favoriteButtons.forEach((button) => {
      if (button.dataset.favorite !== productName) return;
      const isFavorite = favorites.has(productName);
      button.setAttribute("aria-pressed", String(isFavorite));
      button.textContent = isFavorite ? localized("Remove from favourites", "Hiq nga të preferuarat") : localized("Add to favourites", "Shto te të preferuarat");
    });

    renderFavorites();
  }

  favoriteButtons.forEach((button) => {
    button.addEventListener("click", () => toggleFavorite(button.dataset.favorite));
  });

  renderFavorites();
}

function initializeRegistrationForm() {
  const form = document.querySelector("#registration-form");
  if (!form) return;

  const fields = {
    company: form.querySelector("#company-name"),
    email: form.querySelector("#contact-email"),
    type: form.querySelector("#business-type"),
    message: form.querySelector("#enquiry-message"),
  };
  const errors = {
    company: form.querySelector("#company-error"),
    email: form.querySelector("#email-error"),
    type: form.querySelector("#type-error"),
    message: form.querySelector("#message-error"),
  };
  const summary = form.querySelector("#form-summary");

  if (Object.values(fields).some((field) => !field)
    || Object.values(errors).some((error) => !error)
    || !summary) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = {
      company: fields.company.value.trim(),
      email: fields.email.value.trim(),
      type: fields.type.value.trim(),
      message: fields.message.value.trim(),
    };

    Object.entries(values).forEach(([key, value]) => {
      fields[key].value = value;
    });

    const messages = {
      company: values.company.length < 3 ? localized("Enter a company name with at least 3 characters.", "Shkruani emrin e kompanisë me të paktën 3 karaktere.") : "",
      email: values.email && fields.email.validity.valid ? "" : localized("Enter a valid email address.", "Shkruani një adresë emaili të vlefshme."),
      type: values.type ? "" : localized("Choose a business type.", "Zgjidhni llojin e biznesit."),
      message: values.message.length < 10 ? localized("Add a message with at least 10 characters.", "Shkruani një mesazh me të paktën 10 karaktere.") : "",
    };
    let hasErrors = false;

    Object.keys(errors).forEach((key) => {
      errors[key].textContent = messages[key];
      fields[key].setAttribute("aria-invalid", String(Boolean(messages[key])));
      if (messages[key]) hasErrors = true;
    });

    if (hasErrors) {
      summary.hidden = true;
      const firstInvalidField = Object.keys(errors).find((key) => messages[key]);
      fields[firstInvalidField].focus();
      return;
    }

    summary.replaceChildren();
    const heading = document.createElement("h2");
    const note = document.createElement("p");
    const details = document.createElement("ul");

    heading.textContent = localized("Enquiry summary", "Përmbledhje e kërkesës");
    note.textContent = localized("Your details are shown here for this demonstration only. Nothing has been sent or saved.", "Të dhënat tuaja shfaqen këtu vetëm për demonstrim. Asgjë nuk është dërguar apo ruajtur.");

    [
      [localized("Company", "Kompania"), values.company],
      [localized("Business email", "Email-i i biznesit"), values.email],
      [localized("Business type", "Lloji i biznesit"), values.type],
      [localized("Enquiry", "Kërkesa"), values.message],
    ].forEach(([label, value]) => {
      const item = document.createElement("li");
      item.textContent = `${label}: ${value}`;
      details.append(item);
    });

    summary.append(heading, note, details);
    summary.hidden = false;
    summary.focus();
  });
}

initializeMobileNavigation();
addLanguageSwitcher();
applyLanguage(new URLSearchParams(location.search).get("lang") === "sq" || locale === "sq" ? "sq" : "en");
initializeProductSearch();
initializeFavorites();
initializeRegistrationForm();
