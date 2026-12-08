import type { Faq } from "./faqs";

export type Service = {
  slug: string;
  name: string;
  icon: "sparkles" | "shield" | "anchor" | "sun" | "smile" | "baby" | "gem";
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  duration: string;
  visits: string;
  benefits: string[];
  signs: string[];
  steps: { title: string; text: string }[];
  aftercare: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "teeth-cleaning-preventive-dentistry",
    name: "Teeth Cleaning & Preventive Care",
    icon: "shield",
    excerpt: "Professional scaling, polishing and check-ups that stop problems before they start.",
    metaTitle: "Teeth Cleaning & Preventive Care | Dentaleze Dental Clinic",
    metaDescription:
      "Gentle professional teeth cleaning, scaling, polishing and dental check-ups by Dr. Priyanka at Dentaleze Dental Clinic. Prevent cavities and gum disease. Book today.",
    h1: "Teeth Cleaning & Preventive Dentistry",
    answer:
      "Preventive dentistry is routine care — professional cleaning (scaling and polishing), a full dental examination and early detection — that keeps teeth and gums healthy and prevents cavities and gum disease. Most adults benefit from a check-up and cleaning every six months.",
    duration: "30–45 minutes",
    visits: "1 visit, every 6 months",
    benefits: [
      "Removes hardened tartar that brushing cannot",
      "Prevents gum bleeding, bad breath and gum disease",
      "Detects cavities early, when treatment is simple",
      "Leaves teeth smoother, cleaner and brighter",
    ],
    signs: [
      "Bleeding gums while brushing or flossing",
      "Yellow or brown deposits near the gum line",
      "Persistent bad breath",
      "More than six months since your last check-up",
    ],
    steps: [
      { title: "Examination", text: "Dr. Priyanka checks every tooth, your gums, bite and soft tissues, with X-rays only if needed." },
      { title: "Scaling", text: "An ultrasonic scaler gently removes plaque and tartar above and just below the gum line." },
      { title: "Polishing", text: "Teeth are polished to remove surface stains and make plaque harder to stick." },
      { title: "Personal plan", text: "You get simple brushing, flossing and diet advice tailored to your teeth." },
    ],
    aftercare: [
      "Brush twice daily with a fluoride toothpaste for two minutes",
      "Clean between teeth daily with floss or interdental brushes",
      "Limit sugary snacks and drinks between meals",
      "Mild sensitivity after scaling usually settles within a few days",
    ],
    faqs: [
      { q: "How often should I get my teeth professionally cleaned?", a: "Most people need a professional cleaning every six months. If you have gum disease, braces, diabetes or heavy tartar build-up, Dr. Priyanka may recommend a cleaning every three to four months." },
      { q: "Does teeth scaling damage the enamel?", a: "No. Scaling removes only tartar and plaque, not enamel. Modern ultrasonic scalers are designed to be safe for the tooth surface when used by a trained dentist." },
      { q: "Is teeth cleaning painful?", a: "Teeth cleaning is usually comfortable. You may feel vibration and mild sensitivity, especially if there is heavy tartar or inflamed gums. A numbing gel can be used if you are sensitive." },
      { q: "Why do my gums bleed during cleaning?", a: "Bleeding usually means the gums are already inflamed from plaque and tartar (gingivitis). Once the deposits are removed and you clean daily, the bleeding typically reduces within one to two weeks." },
      { q: "Will scaling make gaps between my teeth?", a: "Scaling does not create gaps. Sometimes tartar was filling a space that already existed because of gum shrinkage, so the gap becomes visible once the tartar is removed." },
      { q: "What is the difference between scaling and polishing?", a: "Scaling removes hard tartar deposits; polishing smooths the tooth surface and removes light surface stains. Both are usually done in the same visit." },
      { q: "Can teeth cleaning whiten my teeth?", a: "Cleaning removes surface stains from tea, coffee and tobacco, so teeth often look brighter. It does not change the natural shade of the tooth — that needs professional teeth whitening." },
      { q: "What happens during a routine dental check-up?", a: "The dentist examines your teeth, gums, bite, tongue and mouth lining, checks old fillings, looks for early decay and may take X-rays. You then get advice and a treatment plan if anything needs attention." },
      { q: "Do I need dental X-rays at every visit?", a: "No. X-rays are taken only when they are needed to diagnose hidden decay, bone loss or other problems. Digital X-rays use a very low dose of radiation." },
      { q: "Is teeth cleaning safe during pregnancy?", a: "Yes, routine cleaning is safe and recommended during pregnancy because hormonal changes can make gums more prone to bleeding. The second trimester is usually the most comfortable time." },
      { q: "What are dental sealants and who needs them?", a: "Sealants are thin protective coatings painted on the chewing surfaces of back teeth to block food and bacteria. They are most useful for children and teenagers with deep grooves in their molars." },
      { q: "How can I prevent tartar build-up at home?", a: "Brush twice a day with fluoride toothpaste, clean between your teeth every day, cut down on sugary snacks and keep regular cleaning appointments. Tartar that has already hardened can only be removed by a dentist." },
    ],
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    icon: "sparkles",
    excerpt: "Gentle, modern root canal treatment that relieves pain and saves your natural tooth.",
    metaTitle: "Painless Root Canal Treatment (RCT) | Dentaleze Dental Clinic",
    metaDescription:
      "Gentle, modern root canal treatment with rotary instruments and local anaesthesia at Dentaleze Dental Clinic. Relieve tooth pain and save your natural tooth.",
    h1: "Gentle Root Canal Treatment",
    answer:
      "Root canal treatment (RCT) removes infected or inflamed pulp from inside a tooth, cleans and disinfects the root canals, and seals them so the tooth can be saved instead of extracted. With local anaesthesia and modern rotary instruments, it usually feels similar to getting a filling.",
    duration: "45–90 minutes per visit",
    visits: "1–3 visits, then a crown",
    benefits: [
      "Relieves severe toothache and swelling",
      "Saves your natural tooth and bite",
      "Stops infection spreading to the jaw",
      "Restored tooth looks and works normally",
    ],
    signs: [
      "Severe or throbbing toothache, especially at night",
      "Lingering sensitivity to hot or cold",
      "Swelling or a pimple-like bump on the gum",
      "A darkened tooth or pain on biting",
    ],
    steps: [
      { title: "Diagnosis", text: "An X-ray and tests confirm whether the pulp is infected and how many canals the tooth has." },
      { title: "Numbing & access", text: "The tooth is fully numbed and a small opening is made to reach the pulp chamber." },
      { title: "Cleaning & shaping", text: "Rotary files remove infected pulp, and the canals are disinfected and shaped." },
      { title: "Sealing & crown", text: "Canals are filled and sealed; a crown is usually placed to protect the tooth." },
    ],
    aftercare: [
      "Avoid chewing on the treated side until the final filling or crown",
      "Mild tenderness for 2–3 days is normal and settles with prescribed medicine",
      "Get the recommended crown on time to prevent the tooth from cracking",
      "Contact the clinic if swelling increases or pain worsens",
    ],
    faqs: [
      { q: "Is root canal treatment painful?", a: "With proper local anaesthesia, root canal treatment usually feels similar to having a filling. Most patients find it relieves the severe pain that brought them in. Mild soreness for a few days afterwards is normal." },
      { q: "How many sittings does a root canal take?", a: "Many root canals are completed in one or two visits. Teeth with heavy infection or complex canals may need a third visit. Dr. Priyanka will tell you the expected number after examining your X-ray." },
      { q: "Do I need a crown after a root canal?", a: "Back teeth (molars and premolars) usually need a crown after a root canal because they become more brittle and take heavy chewing forces. Front teeth sometimes only need a filling." },
      { q: "What happens if I delay a root canal?", a: "The infection can spread to the bone, cause a painful abscess and facial swelling, and the tooth may become impossible to save. Early treatment is simpler and more predictable." },
      { q: "Is a root canal better than extracting the tooth?", a: "Saving your natural tooth is generally preferred because it preserves your bite, jawbone and the neighbouring teeth. Extraction is considered only when a tooth cannot be restored." },
      { q: "How long does a root canal treated tooth last?", a: "A well-done root canal with a good crown can last many years, often a lifetime, provided you brush, floss and attend regular check-ups." },
      { q: "Can I eat after root canal treatment?", a: "You can eat once the numbness wears off, usually after two to three hours. Avoid hard or sticky food on that side until the permanent filling or crown is placed." },
      { q: "Will I need antibiotics for a root canal?", a: "Not always. Antibiotics are prescribed only when there is spreading infection, swelling or fever. Cleaning the canals is the main treatment for the infection." },
      { q: "Why does my tooth still hurt after a root canal?", a: "Some tenderness for a few days is normal as the surrounding tissues heal. If pain is severe, increases after three days or comes with swelling, contact the clinic for a review." },
      { q: "What is a rotary root canal?", a: "A rotary root canal uses flexible, motor-driven nickel-titanium files to clean and shape the canals. It is generally faster and more consistent than using hand files alone." },
      { q: "Can a root canal be done on a pregnant woman?", a: "Yes. If a tooth is infected, treating it is often safer than leaving the infection. Dr. Priyanka will plan the timing, anaesthesia and any X-rays with extra precautions." },
      { q: "Can a root canal fail and be redone?", a: "Occasionally a treated tooth can become re-infected, for example if a crown leaks. In many cases a re-treatment can save the tooth again." },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    icon: "anchor",
    excerpt: "Fixed, natural-looking replacements for missing teeth that feel like your own.",
    metaTitle: "Dental Implants for Missing Teeth | Dentaleze Dental Clinic",
    metaDescription:
      "Replace missing teeth with natural-looking dental implants at Dentaleze Dental Clinic. Careful planning, gentle surgery and long-lasting results. Book a consultation.",
    h1: "Dental Implants to Replace Missing Teeth",
    answer:
      "A dental implant is a small titanium post placed in the jawbone that acts like an artificial tooth root. After it fuses with the bone (usually over 3–6 months), a custom crown is fixed on top, giving you a permanent, natural-looking tooth that does not rely on neighbouring teeth.",
    duration: "About 1 hour per implant surgery",
    visits: "2–4 visits over 3–6 months",
    benefits: [
      "Fixed teeth that look and feel natural",
      "Neighbouring teeth are not cut or disturbed",
      "Helps preserve jawbone after tooth loss",
      "Chew and speak confidently",
    ],
    signs: [
      "One or more missing teeth",
      "Loose or uncomfortable dentures",
      "A tooth that cannot be saved",
      "Difficulty chewing because of gaps",
    ],
    steps: [
      { title: "Consultation & scan", text: "Examination and X-ray or 3D scan to check bone height, width and overall health." },
      { title: "Implant placement", text: "Under local anaesthesia, the implant is placed into the jawbone." },
      { title: "Healing", text: "The bone bonds to the implant over a few months; a temporary tooth can be provided." },
      { title: "Final crown", text: "A custom crown matched to your natural teeth is fixed on the implant." },
    ],
    aftercare: [
      "Eat soft food and avoid the area for a few days after surgery",
      "Do not smoke — it significantly increases the risk of implant failure",
      "Clean around the implant as carefully as a natural tooth",
      "Attend regular check-ups so the implant and gums can be monitored",
    ],
    faqs: [
      { q: "Is dental implant surgery painful?", a: "Implant placement is done under local anaesthesia, so you should not feel pain during the procedure. Mild soreness and swelling for a few days afterwards is common and is controlled with prescribed medicines." },
      { q: "How long do dental implants last?", a: "With good oral hygiene and regular check-ups, implants can last many years and often decades. The crown on top may need replacement over time due to normal wear." },
      { q: "Who is a good candidate for dental implants?", a: "Adults with healthy gums and enough jawbone are usually good candidates. Uncontrolled diabetes, heavy smoking and some medical conditions need extra assessment before treatment." },
      { q: "What if I do not have enough bone for an implant?", a: "Bone grafting or other techniques can often build up the bone first. Dr. Priyanka will assess your bone with a scan and discuss the options." },
      { q: "How long does the whole implant process take?", a: "Typically three to six months from placement to final crown, because the bone needs time to bond with the implant. Some cases are suitable for faster protocols." },
      { q: "Are implants better than a dental bridge?", a: "Implants replace a tooth without cutting the neighbouring teeth and help preserve the jawbone. Bridges are faster and avoid surgery. The right choice depends on your teeth, bone and preferences." },
      { q: "Can implants be used to fix loose dentures?", a: "Yes. Two to four implants can hold a denture firmly in place (implant-supported overdentures), which greatly improves comfort and chewing." },
      { q: "Will people notice that I have an implant?", a: "No. The crown is custom-shaped and colour-matched to your surrounding teeth, so it looks like a natural tooth." },
      { q: "Can dental implants fail?", a: "Implant success rates are high, but failures can happen, most often due to smoking, poor hygiene, gum infection or uncontrolled health conditions. Following aftercare advice greatly reduces the risk." },
      { q: "How do I clean a dental implant?", a: "Brush twice daily, clean around the implant with floss or interdental brushes, and attend regular professional cleanings. Implants do not decay, but the gums around them can become infected." },
      { q: "Can I get an implant immediately after tooth extraction?", a: "Sometimes. If the site is free of infection and the bone is suitable, an implant may be placed on the same day as the extraction. Otherwise a healing period is recommended." },
      { q: "How much do dental implants cost?", a: "Cost depends on the number of implants, the implant system, any bone grafting and the type of crown. You will receive a clear, written estimate after your consultation and scan." },
    ],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    icon: "sun",
    excerpt: "Safe, dentist-supervised whitening for a naturally brighter smile.",
    metaTitle: "Professional Teeth Whitening | Dentaleze Dental Clinic",
    metaDescription:
      "Safe, dentist-supervised teeth whitening at Dentaleze Dental Clinic. Brighten stained or yellow teeth in a single visit or with custom home trays. Book now.",
    h1: "Professional Teeth Whitening",
    answer:
      "Professional teeth whitening uses dentist-supervised peroxide gels to lighten the natural shade of your teeth, removing deep stains that brushing and cleaning cannot. It can be done in the clinic in about an hour or at home with custom-fitted trays.",
    duration: "About 60–90 minutes in-clinic",
    visits: "1 visit (in-clinic) or 1–2 weeks (home trays)",
    benefits: [
      "Visibly brighter smile, often in one visit",
      "Gums are protected during treatment",
      "Strength chosen to suit sensitive teeth",
      "Results last longer than store kits",
    ],
    signs: [
      "Yellowing from age, tea or coffee",
      "Stains from smoking or tobacco",
      "Wanting a brighter smile for an event",
      "Healthy teeth without untreated decay",
    ],
    steps: [
      { title: "Shade check", text: "Your current shade is recorded and teeth are checked for decay or sensitivity." },
      { title: "Cleaning", text: "Teeth are cleaned so the whitening gel works evenly." },
      { title: "Gum protection", text: "A protective barrier is placed over your gums before the gel is applied." },
      { title: "Whitening", text: "The whitening gel is applied in cycles; the new shade is compared with the starting shade." },
    ],
    aftercare: [
      "Avoid tea, coffee, red sauces and colas for 48 hours",
      "Mild, temporary sensitivity is common — use a sensitivity toothpaste",
      "Avoid smoking to keep results longer",
      "Occasional top-ups help maintain the shade",
    ],
    faqs: [
      { q: "Is professional teeth whitening safe?", a: "Yes, when done or supervised by a dentist. Your gums are protected, the gel strength is controlled and your teeth are checked first for decay or gum problems that need treatment." },
      { q: "How long do teeth whitening results last?", a: "Results typically last from several months to a couple of years, depending on diet and habits. Tea, coffee and smoking cause the shade to fade faster." },
      { q: "Does teeth whitening cause sensitivity?", a: "Some people feel mild, temporary sensitivity during or after whitening. It usually settles within a day or two, and desensitising gels or toothpaste can help." },
      { q: "Will whitening work on crowns, veneers or fillings?", a: "No. Whitening works only on natural tooth enamel. Existing crowns, veneers or tooth-coloured fillings will not change colour and may need replacing to match your new shade." },
      { q: "How white can my teeth get?", a: "Results vary by person. Yellowish stains usually respond well, while grey stains respond less. The aim is a bright but natural shade that suits your face." },
      { q: "Is in-clinic whitening better than home whitening?", a: "In-clinic whitening gives faster results in a single visit. Home whitening with custom trays works more gradually and is useful for maintenance. Both are effective under a dentist's guidance." },
      { q: "Can whitening damage the enamel?", a: "Professional whitening products used as directed do not damage healthy enamel. Overuse of unregulated products bought online can cause sensitivity and gum irritation." },
      { q: "Who should not get teeth whitening?", a: "Whitening is usually postponed during pregnancy and breastfeeding, and for people with untreated cavities, gum disease or very sensitive teeth until those issues are treated." },
      { q: "What should I avoid eating after whitening?", a: "For about 48 hours avoid strongly coloured foods and drinks such as tea, coffee, red wine, turmeric-heavy curries, beetroot and colas." },
      { q: "Do whitening toothpastes really work?", a: "Whitening toothpastes help remove surface stains but do not change the natural shade of your teeth the way professional whitening does." },
      { q: "Can teenagers get their teeth whitened?", a: "Whitening is generally not recommended for young teenagers because their tooth nerves are larger and more sensitive. Dr. Priyanka can advise based on age and dental health." },
      { q: "Should I get a cleaning before whitening?", a: "Yes. A professional cleaning removes plaque and surface stains first, so the whitening gel can work evenly and give a better result." },
    ],
  },
  {
    slug: "braces-and-clear-aligners",
    name: "Braces & Clear Aligners",
    icon: "smile",
    excerpt: "Straighter teeth with metal, ceramic braces or nearly invisible aligners.",
    metaTitle: "Braces & Clear Aligners | Dentaleze Dental Clinic",
    metaDescription:
      "Straighten crooked or gapped teeth with metal braces, ceramic braces or clear aligners at Dentaleze Dental Clinic. Treatment for teens and adults. Book a consultation.",
    h1: "Braces & Clear Aligners",
    answer:
      "Braces and clear aligners are orthodontic treatments that gradually move teeth into better positions to correct crowding, gaps and bite problems. Braces use brackets and wires fixed to the teeth, while clear aligners are removable, nearly invisible trays changed every one to two weeks.",
    duration: "Typically 6–24 months",
    visits: "Review every 4–8 weeks",
    benefits: [
      "Straighter, more confident smile",
      "Easier cleaning of well-aligned teeth",
      "Corrects bite problems that cause wear",
      "Discreet options for working adults",
    ],
    signs: [
      "Crowded or overlapping teeth",
      "Gaps between teeth",
      "Upper teeth sticking out (overjet)",
      "Overbite, underbite or crossbite",
    ],
    steps: [
      { title: "Assessment", text: "Photos, X-rays and impressions or scans are taken to study your teeth and bite." },
      { title: "Treatment plan", text: "We explain your options — metal, ceramic or aligners — with expected duration." },
      { title: "Active treatment", text: "Braces are fitted or aligners delivered, with regular adjustment visits." },
      { title: "Retention", text: "Retainers keep your teeth in their new position after treatment." },
    ],
    aftercare: [
      "Brush carefully around brackets after every meal",
      "Avoid hard and sticky foods with fixed braces",
      "Wear aligners 20–22 hours a day for them to work",
      "Wear your retainer exactly as advised to prevent relapse",
    ],
    faqs: [
      { q: "What is the best age to get braces?", a: "Most children have an orthodontic check by age seven to nine, and treatment often starts between 10 and 14. Adults can get braces or aligners at any age as long as their gums are healthy." },
      { q: "Are clear aligners as effective as braces?", a: "For mild to moderate crowding and spacing, aligners can be very effective. Complex bite problems may still be treated more predictably with fixed braces. Your assessment will show which is suitable." },
      { q: "How long does braces treatment take?", a: "Most treatments take between 6 and 24 months, depending on how much the teeth need to move and how consistently instructions are followed." },
      { q: "Do braces hurt?", a: "You may feel pressure and soreness for a few days after braces are fitted or adjusted. This is normal and usually eased with soft foods and mild pain relief." },
      { q: "What foods should I avoid with braces?", a: "Avoid hard foods like nuts and ice, sticky foods like toffee and chewing gum, and biting directly into hard fruits. Cut food into small pieces instead." },
      { q: "Can adults get braces?", a: "Yes. Many adults choose braces or clear aligners to fix crowding, gaps or bite problems. Ceramic braces and aligners are popular because they are discreet." },
      { q: "What is the difference between metal and ceramic braces?", a: "Both work the same way. Ceramic braces use tooth-coloured brackets that are less noticeable, while metal braces are more durable and usually cost less." },
      { q: "How many hours a day must I wear clear aligners?", a: "Aligners should be worn 20 to 22 hours a day and removed only for eating, drinking anything other than water, and cleaning." },
      { q: "Do I need a retainer after braces?", a: "Yes. Teeth tend to drift back after treatment, so a retainer is essential. Your dentist will advise whether you need a fixed or removable retainer and how long to wear it." },
      { q: "Will braces affect my speech?", a: "Braces rarely affect speech. Aligners may cause a slight lisp for the first few days, which usually disappears as your tongue adapts." },
      { q: "Do teeth need to be removed for braces?", a: "Not always. Extractions are recommended only when there is not enough space to align the teeth properly. Your plan will explain if any are needed and why." },
      { q: "How often do I need to visit during orthodontic treatment?", a: "Typically every four to eight weeks for adjustments or to check aligner progress. Regular visits keep treatment on schedule." },
    ],
  },
  {
    slug: "kids-dentistry",
    name: "Kids' Dentistry",
    icon: "baby",
    excerpt: "Friendly, patient dental care that helps children enjoy their visits.",
    metaTitle: "Kids' Dentistry & Children's Dental Care | Dentaleze",
    metaDescription:
      "Gentle, friendly dental care for babies, children and teens at Dentaleze Dental Clinic — check-ups, fluoride, sealants, fillings and habit counselling.",
    h1: "Gentle Dental Care for Kids",
    answer:
      "Kids' dentistry (paediatric dentistry) is dental care for babies, children and teenagers — check-ups, cleaning, fluoride, sealants, cavity treatment and habit guidance — delivered in a calm, child-friendly way. A child's first dental visit is recommended by their first birthday or within six months of the first tooth.",
    duration: "20–40 minutes",
    visits: "Check-up every 6 months",
    benefits: [
      "Builds positive, fear-free dental habits",
      "Early cavities caught and treated simply",
      "Fluoride and sealants protect new teeth",
      "Guidance on thumb-sucking and diet",
    ],
    signs: [
      "First tooth has appeared",
      "White, brown or black spots on teeth",
      "Toothache or swelling",
      "Thumb-sucking beyond age four",
    ],
    steps: [
      { title: "Friendly welcome", text: "We introduce the chair and instruments with a tell-show-do approach." },
      { title: "Gentle check-up", text: "Teeth, gums and growth are examined while the child sits comfortably." },
      { title: "Protection", text: "Cleaning, fluoride varnish or sealants are applied when needed." },
      { title: "Parent guidance", text: "Parents receive simple brushing, diet and habit advice." },
    ],
    aftercare: [
      "Brush your child's teeth twice daily with an age-appropriate amount of fluoride toothpaste",
      "Avoid putting babies to sleep with a milk bottle",
      "Limit sweets, juices and sticky snacks between meals",
      "Supervise brushing until around age seven or eight",
    ],
    faqs: [
      { q: "When should my child first see a dentist?", a: "By the first birthday, or within six months of the first tooth appearing. Early visits help prevent cavities and get children comfortable with the dentist." },
      { q: "Why treat milk teeth if they will fall out anyway?", a: "Milk teeth help children chew, speak clearly and hold space for permanent teeth. Untreated decay can cause pain, infection and damage to the permanent tooth growing underneath." },
      { q: "How much toothpaste should my child use?", a: "For children under three, use a smear the size of a grain of rice. From three to six years, use a pea-sized amount of fluoride toothpaste, and supervise brushing." },
      { q: "What is fluoride varnish?", a: "Fluoride varnish is a protective coating painted on the teeth that strengthens enamel and helps prevent cavities. It is quick, painless and safe for children." },
      { q: "What is early childhood caries (bottle decay)?", a: "It is rapid tooth decay in young children, often caused by frequent sugary drinks or sleeping with a milk bottle. It usually starts on the upper front teeth." },
      { q: "How can I prepare my child for a dental visit?", a: "Talk about the visit positively, avoid words like 'pain' or 'injection', read a picture book about the dentist, and book a time when your child is usually rested." },
      { q: "Is thumb-sucking harmful to teeth?", a: "Thumb-sucking is normal in infants, but if it continues after age four it can push teeth forward and affect the bite. We offer gentle habit-breaking guidance." },
      { q: "Are dental X-rays safe for children?", a: "Yes. Digital dental X-rays use a very low dose of radiation, and they are only taken when necessary to diagnose hidden problems." },
      { q: "What should I do if my child knocks out a tooth?", a: "For a permanent tooth, hold it by the crown, rinse gently, and try to place it back or keep it in milk, then come to the clinic immediately. Do not try to replant a milk tooth." },
      { q: "At what age do children start losing milk teeth?", a: "Usually around six years, starting with the lower front teeth. Most children lose their last milk teeth around age 12." },
      { q: "Can children get fillings and root canals?", a: "Yes. Children can have tooth-coloured fillings and, when needed, a pulp treatment for milk teeth. Treatment is done gently with child-friendly techniques." },
      { q: "How can I protect my child's teeth from cavities?", a: "Brush twice daily with fluoride toothpaste, limit sugary snacks and drinks, avoid night-time bottles, and visit the dentist every six months for check-ups and fluoride." },
    ],
  },
  {
    slug: "smile-makeover",
    name: "Smile Makeover",
    icon: "gem",
    excerpt: "Veneers, bonding, crowns and contouring planned around your face and goals.",
    metaTitle: "Smile Makeover, Veneers & Bonding | Dentaleze Dental Clinic",
    metaDescription:
      "Personalised smile makeovers at Dentaleze Dental Clinic — veneers, composite bonding, crowns, gum contouring and whitening designed to suit your face.",
    h1: "Smile Makeover & Cosmetic Dentistry",
    answer:
      "A smile makeover is a personalised cosmetic dentistry plan that combines treatments such as teeth whitening, veneers, composite bonding, crowns and gum contouring to improve the colour, shape, size and alignment of your teeth, designed to suit your face and personality.",
    duration: "Depends on treatments chosen",
    visits: "Usually 2–4 visits",
    benefits: [
      "Smile designed around your face shape",
      "Fixes chips, gaps, stains and uneven teeth",
      "Natural-looking, tooth-coloured materials",
      "A confident smile for photos and events",
    ],
    signs: [
      "Chipped, worn or uneven teeth",
      "Gaps or small teeth",
      "Stains that whitening cannot fix",
      "A 'gummy' or uneven gum line",
    ],
    steps: [
      { title: "Smile consultation", text: "We discuss what you would like to change and take photos and scans." },
      { title: "Smile design", text: "A plan is created to balance tooth shape, colour and proportion with your face." },
      { title: "Preview", text: "Where possible, a trial or mock-up lets you preview the result." },
      { title: "Treatment", text: "Treatments are carried out in a planned sequence for a natural finish." },
    ],
    aftercare: [
      "Avoid biting hard objects like pens or nails",
      "Wear a night guard if you grind your teeth",
      "Limit staining foods to keep bonding bright",
      "Attend regular check-ups and professional polishing",
    ],
    faqs: [
      { q: "What treatments are included in a smile makeover?", a: "A makeover may include teeth whitening, porcelain or composite veneers, bonding, crowns, gum contouring, aligners or replacing missing teeth. Each plan is personalised." },
      { q: "What is the difference between veneers and crowns?", a: "Veneers are thin shells bonded to the front surface of teeth to improve appearance. Crowns cover the entire tooth and are used when a tooth is weakened, heavily filled or root canal treated." },
      { q: "How long do veneers last?", a: "Porcelain veneers commonly last 10 to 15 years or more with good care, while composite veneers usually last around five to seven years and are easier to repair." },
      { q: "Is composite bonding permanent?", a: "Bonding is long-lasting but not permanent. It may chip or stain over time and can be repaired or polished during routine visits." },
      { q: "Will a smile makeover look natural?", a: "Yes, when planned well. The goal is a smile that suits your face, lips and skin tone rather than an artificially white or bulky look." },
      { q: "Do veneers damage natural teeth?", a: "Porcelain veneers usually require a thin layer of enamel to be removed. Composite and minimal-preparation veneers may need little or no reduction. Dr. Priyanka will explain what your plan involves." },
      { q: "Can I preview my new smile before treatment?", a: "In many cases, yes. A trial smile or mock-up can be placed over your teeth so you can see and approve the proposed shape before treatment begins." },
      { q: "What is gum contouring?", a: "Gum contouring reshapes an uneven or excessive gum line to make teeth look better proportioned. It is often used to improve a 'gummy' smile." },
      { q: "How long does a smile makeover take?", a: "Simple bonding or whitening can be done in one visit. Veneers or crowns usually take two to three visits over a couple of weeks, and plans with aligners take longer." },
      { q: "Can a smile makeover fix gaps between teeth?", a: "Yes. Small gaps can be closed with bonding or veneers, while larger gaps or bite issues may be better treated with aligners first." },
      { q: "Is a smile makeover suitable before a wedding?", a: "Yes, but plan early. Starting three to six months before the date allows time for whitening, bonding or veneers, and longer if alignment is needed." },
      { q: "How do I care for veneers and bonding?", a: "Brush and floss normally, avoid biting hard objects, limit strongly staining foods and attend regular check-ups. Wear a night guard if you grind your teeth." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
