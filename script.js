// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
    }
});

// Carousel Functionality
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const dotsContainer = document.querySelector('.carousel-dots');

let currentSlide = 0;
const totalSlides = slides.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.dot');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + totalSlides) % totalSlides;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(n) {
    showSlide(n);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Auto-play carousel
let autoplayInterval = setInterval(nextSlide, 5000);

// Pause autoplay on hover
document.querySelector('.carousel').addEventListener('mouseenter', () => {
    clearInterval(autoplayInterval);
});

document.querySelector('.carousel').addEventListener('mouseleave', () => {
    autoplayInterval = setInterval(nextSlide, 5000);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Appointment Form Handling
const appointmentForm = document.getElementById('appointmentForm');

// Disease list for dropdown
const diseases = [
    "Diabetes (Sugar)", "Blood Pressure", "Asthma", "Joint Pain", "Skin Diseases", "Stomach Problems", "Liver Issues", "Kidney Problems", "Migraine", "Thyroid", "Allergy", "Weakness / Fatigue", "Anxiety", "Depression", "Fever", "Viral Infections", "Bacterial Infections", "Obesity", "Eating Disorders", "Insomnia", "Eye Problems", "Ear Infections", "Dental Issues", "Throat Infections", "Sinusitis", "Bronchitis", "Pneumonia", "Heart Disease", "Cholesterol", "Arthritis", "Osteoporosis", "Back Pain", "Neck Pain", "Carpal Tunnel", "Sports Injuries", "Burns", "Wounds", "Alzheimer's", "Parkinson's", "Epilepsy", "Vertigo", "Tinnitus", "Glaucoma", "Cataract", "Vision Problems", "Hearing Loss", "Gum Disease", "Tooth Decay", "Mouth Ulcers", "Speech Disorders", "Tuberculosis", "COPD", "Shortness of Breath", "Chronic Cough", "COVID-19", "Malaria", "Dengue", "Typhoid", "Food Poisoning", "Nausea & Vomiting", "Gastritis", "Acid Reflux", "IBS", "Hemorrhoids", "Anal Fissure", "Appendicitis", "Fatty Liver", "Cirrhosis", "Kidney Failure", "Bladder Infection", "Prostate Problems", "Endometriosis", "Fibroids", "Infertility", "Sexual Dysfunction", "Breast Cancer", "Lung Cancer", "Genetic Disorders", "Eczema", "Psoriasis", "Acne", "Rashes", "Fungal Infections", "Vitiligo", "Hair Loss", "Dandruff", "Nail Disorders", "Gout", "Rheumatoid Arthritis", "Spondylitis", "Sciatica", "Frozen Shoulder", "Tennis Elbow", "Plantar Fasciitis", "Muscle Strain", "Ligament Tear", "Sprain", "Angina", "Heart Attack", "Arrhythmia", "Heart Failure", "Anemia", "Hemophilia", "Leukemia", "HIV/AIDS", "Herpes", "Chickenpox", "Measles", "Mumps", "Rubella", "Whooping Cough", "Tetanus", "Diphtheria", "Polio", "Meningitis", "Encephalitis", "Stroke", "Brain Tumor", "Cluster Headache", "Tension Headache", "Bipolar Disorder", "Schizophrenia", "OCD", "PTSD", "Panic Disorder", "Phobias", "Sleep Apnea", "Narcolepsy", "Restless Leg Syndrome", "Hypothermia", "Heat Stroke", "Frostbite", "Radiation Exposure", "Poisoning", "Insect Bites", "Animal Bites", "Rabies", "Travel Medicine", "Jet Lag", "Motion Sickness", "Altitude Sickness", "Emphysema", "Pleurisy", "Pulmonary Embolism", "Lung Fibrosis", "Pericarditis", "Cardiomyopathy", "Valve Disease", "Deep Vein Thrombosis", "Varicose Veins", "Blood Clots", "Crohn's Disease", "Ulcerative Colitis", "Celiac Disease", "Diverticulitis", "Pancreatitis", "Gallstones", "Liver Cancer", "Polycystic Kidney", "Nephritis", "Kidney Cancer", "Overactive Bladder", "Incontinence", "Erectile Dysfunction", "Low Testosterone", "Testicular Cancer", "Ovarian Cysts", "Cervical Cancer", "Uterine Cancer", "Miscarriage", "Ectopic Pregnancy", "Preeclampsia", "Gestational Diabetes", "Postpartum Depression", "Growth Disorders", "Developmental Delays", "Cerebral Palsy", "Down Syndrome", "Cystic Fibrosis", "Muscular Dystrophy", "Sickle Cell Anemia", "Thalassemia", "Hemochromatosis", "Osteomyelitis", "Paget's Disease", "Bone Cancer", "Rickets", "Lupus", "Scleroderma", "Rosacea", "Warts", "Moles", "Skin Cancer", "Melanoma", "Ringworm", "Scabies", "Lice", "Bed Bugs", "Shingles", "Cold Sores", "Impetigo", "Cellulitis", "Abscess", "Boils", "Hay Fever", "Food Allergies", "Drug Allergies", "Latex Allergy", "Pet Allergies", "Dust Allergy", "Mold Allergy", "Anaphylaxis", "Multiple Sclerosis", "ALS", "Huntington's Disease", "Myasthenia Gravis", "Bell's Palsy", "Trigeminal Neuralgia", "Peripheral Neuropathy", "Guillain-Barré", "Restless Leg", "Fibromyalgia", "Chronic Fatigue", "Lyme Disease", "West Nile Virus", "Zika Virus", "Ebola", "SARS", "MERS", "Influenza", "Swine Flu", "Bird Flu", "Colon Cancer", "Stomach Cancer", "Esophageal Cancer", "Pancreatic Cancer", "Bladder Cancer", "Thyroid Cancer", "Lymphoma", "Myeloma", "Atrial Fibrillation", "Bradycardia", "Tachycardia", "Mitral Valve Prolapse", "Aortic Stenosis", "Endocarditis", "Myocarditis", "Sarcoidosis", "Pneumothorax", "Hemothorax", "Pleural Effusion", "Atelectasis", "Hydrocephalus", "Aneurysm", "Dementia", "Vascular Dementia", "Lewy Body Dementia", "Frontotemporal Dementia", "Concussion", "Traumatic Brain Injury", "Spinal Cord Injury", "Spinal Stenosis", "Herniated Disc", "Degenerative Disc", "Scoliosis", "Kyphosis", "Lordosis", "Bursitis", "Tendonitis", "Rotator Cuff Tear", "ACL Tear", "Meniscus Tear", "Shin Splints", "Stress Fracture", "Compound Fracture", "Hairline Fracture", "Dislocation", "Hiatal Hernia", "Inguinal Hernia", "Umbilical Hernia", "Femoral Hernia", "Gastroenteritis", "Peptic Ulcer", "Duodenal Ulcer", "H. Pylori Infection", "Lactose Intolerance", "Gluten Sensitivity", "Irritable Bowel", "Inflammatory Bowel", "Bowel Obstruction", "Intestinal Perforation", "Hepatitis A", "Hepatitis B", "Hepatitis C", "Hepatitis D", "Hepatitis E", "Liver Abscess", "Liver Cyst", "Biliary Cirrhosis", "Cholangitis", "Cholecystitis", "Acute Kidney Injury", "Chronic Kidney Disease", "Glomerulonephritis", "Pyelonephritis", "Renal Artery Stenosis", "Hydronephrosis", "Nephrotic Syndrome", "Renal Cyst", "Urethritis", "Cystitis", "Interstitial Cystitis", "Urinary Retention", "Hematuria", "Proteinuria", "Pyuria", "Benign Prostatic Hyperplasia", "Prostatitis", "Prostate Cancer", "Epididymitis", "Orchitis", "Varicocele", "Hydrocele", "Testicular Torsion", "Peyronie's Disease", "Premature Ejaculation", "Vaginitis", "Vulvodynia", "Pelvic Inflammatory Disease", "Amenorrhea", "Dysmenorrhea", "Menorrhagia", "Metrorrhagia", "Premenstrual Syndrome", "Premenstrual Dysphoric", "Menopause Symptoms", "Hot Flashes", "Vaginal Dryness", "Uterine Prolapse", "Bartholin Cyst", "Morning Sickness", "Hyperemesis Gravidarum", "Placenta Previa", "Placental Abruption", "Preterm Labor", "Postpartum Hemorrhage", "Mastitis", "Breastfeeding Issues", "Neonatal Jaundice", "Colic", "Diaper Rash", "Cradle Cap", "Thrush", "Hand Foot Mouth Disease", "Roseola", "Fifth Disease", "Kawasaki Disease", "Henoch-Schonlein Purpura", "Intussusception", "Pyloric Stenosis", "Failure to Thrive", "Febrile Seizures", "Breath Holding Spells", "Night Terrors", "Sleepwalking", "Bedwetting", "Conjunctivitis", "Blepharitis", "Stye", "Chalazion", "Dry Eye Syndrome", "Macular Degeneration", "Diabetic Retinopathy", "Retinal Detachment", "Uveitis", "Keratitis", "Corneal Ulcer", "Pterygium", "Pinguecula", "Amblyopia", "Strabismus", "Nystagmus", "Color Blindness", "Night Blindness", "Otitis Media", "Otitis Externa", "Swimmer's Ear", "Eardrum Perforation", "Meniere's Disease", "Labyrinthitis", "Vestibular Neuritis", "Acoustic Neuroma", "Earwax Blockage", "Cholesteatoma", "Cavities", "Gingivitis", "Periodontitis", "Tooth Abscess", "Tooth Sensitivity", "Bruxism", "TMJ Disorder", "Oral Thrush", "Oral Cancer", "Leukoplakia", "Hives", "Angioedema", "Contact Dermatitis", "Atopic Dermatitis", "Seborrheic Dermatitis", "Perioral Dermatitis", "Keratosis Pilaris", "Actinic Keratosis", "Seborrheic Keratosis", "Keloid Scars", "Hypertrophic Scars", "Stretch Marks", "Age Spots", "Freckles", "Melasma", "Hyperpigmentation", "Hypopigmentation", "Pityriasis Alba", "Pityriasis Rosea", "Lichen Planus", "Lichen Sclerosus", "Pemphigus", "Bullous Pemphigoid", "Dermatitis Herpetiformis", "Folliculitis", "Hidradenitis Suppurativa", "Pilonidal Cyst", "Epidermoid Cyst", "Lipoma", "Hemangioma", "Cherry Angioma", "Spider Veins", "Port Wine Stain", "Cafe Au Lait Spots", "Mongolian Spots", "Alopecia Areata", "Androgenic Alopecia", "Telogen Effluvium", "Trichotillomania", "Hirsutism", "Hypertrichosis", "Onychomycosis", "Paronychia", "Ingrown Toenail", "Nail Psoriasis", "Addison's Disease", "Cushing's Syndrome", "Hyperthyroidism", "Hypothyroidism", "Graves' Disease", "Hashimoto's Thyroiditis", "Thyroid Nodules", "Goiter", "Hyperparathyroidism", "Hypoparathyroidism", "Pituitary Adenoma", "Acromegaly", "Gigantism", "Dwarfism", "Growth Hormone Deficiency", "Diabetes Insipidus", "Type 1 Diabetes", "Type 2 Diabetes", "Prediabetes", "Metabolic Syndrome", "Hypoglycemia", "Hyperglycemia", "Diabetic Neuropathy", "Diabetic Nephropathy", "Diabetic Foot", "Diabetic Ketoacidosis", "Hyperosmolar Syndrome", "Hyperlipidemia", "Hypertriglyceridemia", "Familial Hypercholesterolemia", "Morbid Obesity", "Overweight", "Underweight", "Anorexia Nervosa", "Bulimia Nervosa", "Binge Eating Disorder", "Pica", "Rumination Disorder", "Avoidant Food Intake", "Generalized Anxiety", "Social Anxiety", "Separation Anxiety", "Agoraphobia", "Claustrophobia", "Acrophobia", "Major Depression", "Persistent Depressive", "Seasonal Affective", "Postpartum Psychosis", "Schizoaffective Disorder", "Delusional Disorder", "Brief Psychotic Disorder", "Paranoid Personality", "Schizoid Personality", "Schizotypal Personality", "Antisocial Personality", "Borderline Personality", "Histrionic Personality", "Narcissistic Personality", "Avoidant Personality", "Dependent Personality", "Obsessive Compulsive Personality", "Dissociative Identity", "Dissociative Amnesia", "Depersonalization Disorder", "Conversion Disorder", "Somatic Symptom Disorder", "Illness Anxiety Disorder", "Factitious Disorder", "Munchausen Syndrome", "Oppositional Defiant", "Conduct Disorder", "Intermittent Explosive", "Kleptomania", "Pyromania", "Gambling Disorder", "Internet Gaming Disorder", "Body Dysmorphic Disorder", "Hoarding Disorder", "Excoriation Disorder", "Tourette Syndrome", "Persistent Motor Tic", "Provisional Tic Disorder", "Selective Mutism", "Reactive Attachment", "Disinhibited Social Engagement", "Adjustment Disorder", "Acute Stress Disorder", "Sepsis", "Septic Shock", "Toxic Shock Syndrome", "Necrotizing Fasciitis", "Gas Gangrene", "Rheumatic Fever", "Scarlet Fever", "Strep Throat", "Tonsillitis", "Pharyngitis", "Laryngitis", "Epiglottitis", "Croup", "Pertussis", "Legionnaires Disease", "Q Fever", "Brucellosis", "Anthrax", "Plague", "Tularemia", "Botulism", "Clostridium Difficile", "E. Coli Infection", "Salmonella", "Shigella", "Campylobacter", "Listeria", "Yersinia", "Vibrio", "Cholera", "Giardiasis", "Cryptosporidiosis", "Amebiasis", "Toxoplasmosis", "Trichinosis", "Tapeworm", "Roundworm", "Hookworm", "Pinworm", "Whipworm", "Ascariasis", "Strongyloidiasis", "Filariasis", "Schistosomiasis", "Leishmaniasis", "Trypanosomiasis", "Chagas Disease", "Yellow Fever", "Chikungunya", "Japanese Encephalitis", "Tick-Borne Encephalitis", "Rocky Mountain Spotted Fever", "Ehrlichiosis", "Anaplasmosis", "Babesiosis", "Bartonellosis", "Cat Scratch Disease", "Rat Bite Fever", "Hantavirus", "Marburg Virus", "Lassa Fever", "Rift Valley Fever", "Crimean-Congo Fever", "Monkeypox", "Smallpox", "Cowpox", "Molluscum Contagiosum", "Hand Warts", "Plantar Warts", "Genital Warts", "HPV Infection", "Syphilis", "Gonorrhea", "Chlamydia", "Trichomoniasis", "Mycoplasma Genitalium", "Ureaplasma", "Bacterial Vaginosis", "Yeast Infection", "Candidiasis", "Oral Candidiasis", "Esophageal Candidiasis", "Invasive Candidiasis", "Aspergillosis", "Histoplasmosis", "Coccidioidomycosis", "Blastomycosis", "Cryptococcosis", "Pneumocystis Pneumonia", "Mucormycosis", "Sporotrichosis", "Tinea Capitis", "Tinea Corporis", "Tinea Cruris", "Tinea Pedis", "Tinea Unguium", "Tinea Versicolor", "Pityriasis Versicolor", "Athlete's Foot", "Jock Itch", "Hypertension", "Hypotension", "Orthostatic Hypotension", "Pulmonary Hypertension", "Portal Hypertension", "Intracranial Hypertension", "Eclampsia", "HELLP Syndrome", "Thrombocytopenia", "Thrombocytosis", "Polycythemia Vera", "Essential Thrombocythemia", "Myelofibrosis", "Myelodysplastic Syndrome", "Aplastic Anemia", "Pernicious Anemia", "Iron Deficiency Anemia", "Vitamin B12 Deficiency", "Folate Deficiency", "Hemolytic Anemia", "Autoimmune Hemolytic Anemia", "G6PD Deficiency", "Spherocytosis", "Elliptocytosis", "Von Willebrand Disease", "Hemophilia A", "Hemophilia B", "Factor V Leiden", "Prothrombin Mutation", "Antiphospholipid Syndrome", "Protein C Deficiency", "Protein S Deficiency", "Antithrombin Deficiency", "Systemic Lupus Erythematosus", "Sjogren's Syndrome", "Polymyalgia Rheumatica", "Giant Cell Arteritis", "Takayasu Arteritis", "Polyarteritis Nodosa", "Wegener's Granulomatosis", "Churg-Strauss Syndrome", "Microscopic Polyangiitis", "Behcet's Disease", "Dermatomyositis", "Polymyositis", "Mixed Connective Tissue", "Undifferentiated Connective Tissue", "Ankylosing Spondylitis", "Psoriatic Arthritis", "Reactive Arthritis", "Enteropathic Arthritis", "Juvenile Idiopathic Arthritis", "Still's Disease", "Septic Arthritis", "Calcium Pyrophosphate", "Pseudogout", "Osteoarthritis", "Osteopenia", "Osteomalacia", "Osteogenesis Imperfecta", "Osteochondritis Dissecans", "Osteochondroma", "Enchondroma", "Chondrosarcoma", "Osteosarcoma", "Ewing Sarcoma", "Chondromalacia Patellae", "Patellofemoral Syndrome", "Iliotibial Band Syndrome", "Patellar Tendinitis", "Achilles Tendinitis", "Achilles Rupture", "Biceps Tendinitis", "De Quervain's Tenosynovitis", "Trigger Finger", "Dupuytren's Contracture", "Ganglion Cyst", "Baker's Cyst", "Tarsal Tunnel Syndrome", "Cubital Tunnel Syndrome", "Thoracic Outlet Syndrome", "Compartment Syndrome", "Rhabdomyolysis", "Myositis", "Myopathy", "Myotonia", "Lambert-Eaton Syndrome", "Acute Respiratory Distress", "Respiratory Failure", "Hypoxia", "Hypercapnia", "Hyperventilation", "Hypoventilation", "Apnea", "Dyspnea", "Orthopnea", "Paroxysmal Nocturnal Dyspnea", "Tachypnea", "Bradypnea", "Cheyne-Stokes Respiration", "Kussmaul Breathing", "Biot's Respiration", "Hemoptysis", "Wheezing", "Stridor", "Rales", "Rhonchi", "Pleural Rub", "Cyanosis", "Clubbing", "Barrel Chest", "Pectus Excavatum", "Pectus Carinatum", "Flail Chest", "Rib Fracture", "Costochondritis", "Tietze Syndrome"
];

const diseaseSearch = document.getElementById('diseaseSearch');
const diseaseDropdown = document.getElementById('diseaseDropdown');
const selectedDiseaseInput = document.getElementById('selectedDisease');

if (diseaseSearch) {
    diseaseSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        diseaseDropdown.innerHTML = '';
        
        if (searchTerm.length > 0) {
            const filtered = diseases.filter(d => d.toLowerCase().includes(searchTerm));
            
            if (filtered.length > 0) {
                filtered.slice(0, 50).forEach(disease => {
                    const option = document.createElement('div');
                    option.className = 'disease-option';
                    option.textContent = disease;
                    option.addEventListener('click', function() {
                        diseaseSearch.value = disease;
                        selectedDiseaseInput.value = disease;
                        diseaseDropdown.classList.remove('show');
                    });
                    diseaseDropdown.appendChild(option);
                });
                diseaseDropdown.classList.add('show');
            } else {
                diseaseDropdown.classList.remove('show');
            }
        } else {
            diseaseDropdown.classList.remove('show');
        }
    });
    
    diseaseSearch.addEventListener('focus', function() {
        if (this.value.length > 0) {
            diseaseDropdown.classList.add('show');
        }
    });
    
    document.addEventListener('click', function(e) {
        if (!diseaseSearch.contains(e.target) && !diseaseDropdown.contains(e.target)) {
            diseaseDropdown.classList.remove('show');
        }
    });
}

// Force enable all form inputs immediately
if (appointmentForm) {
    const allInputs = appointmentForm.querySelectorAll('input, select, textarea');
    allInputs.forEach(input => {
        input.disabled = false;
        input.readOnly = false;
        input.style.pointerEvents = 'auto';
        input.style.userSelect = 'text';
        input.style.cursor = 'text';
        input.style.zIndex = '100';
    });
    
    // Prevent default form submission
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
    });
}

// WhatsApp Button Handler
const whatsappBtn = document.getElementById('sendWhatsApp');
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();
            return;
        }
        
        const formData = new FormData(appointmentForm);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email');
        const date = formData.get('date');
        const treatment = formData.get('treatment');
        const disease = formData.get('disease');
        const concern = formData.get('concern');
        
        const whatsappMessage = `*New Appointment Request*%0A%0A` +
            `*Name:* ${name}%0A` +
            `*Phone:* ${phone}%0A` +
            `*Email:* ${email}%0A` +
            `*Preferred Date:* ${date}%0A` +
            `*Treatment Type:* ${treatment}%0A` +
            `*Disease/Condition:* ${disease}%0A` +
            `*Additional Details:* ${concern || 'None'}`;
        
        window.open(`https://wa.me/923488628969?text=${whatsappMessage}`, '_blank');
        setTimeout(() => appointmentForm.reset(), 500);
    });
}

// Email Button Handler
const emailBtn = document.getElementById('sendEmail');
if (emailBtn) {
    emailBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();
            return;
        }
        
        const formData = new FormData(appointmentForm);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email');
        const date = formData.get('date');
        const treatment = formData.get('treatment');
        const disease = formData.get('disease');
        const concern = formData.get('concern');
        
        const emailSubject = `New Appointment Request - ${name}`;
        const emailBody = `New Appointment Request%0A%0A` +
            `Name: ${name}%0A` +
            `Phone: ${phone}%0A` +
            `Email: ${email}%0A` +
            `Preferred Date: ${date}%0A` +
            `Treatment Type: ${treatment}%0A` +
            `Disease/Condition: ${disease}%0A` +
            `Additional Details: ${concern || 'None'}`;
        
        window.location.href = `mailto:arjundayaram97@gmail.com?subject=${emailSubject}&body=${emailBody}`;
        setTimeout(() => appointmentForm.reset(), 500);
    });
}

// Intersection Observer for scroll animations - DISABLED FOR PERFORMANCE
/*
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections (excluding form)
document.querySelectorAll('.service-card, .disease-card, .doctor-placeholder, .doctor-card, .coordinator-card, .availability-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});
*/

// Disease cards hover effect
document.querySelectorAll('.disease-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255, 255, 255, 0.25)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255, 255, 255, 0.15)';
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    ripple.style.top = `${event.clientY - button.offsetTop - radius}px`;
    ripple.classList.add('ripple');

    const rippleEffect = button.getElementsByClassName('ripple')[0];
    if (rippleEffect) {
        rippleEffect.remove();
    }

    button.appendChild(ripple);
}

document.querySelectorAll('.btn-primary, .btn-secondary, .btn-call, .btn-whatsapp, .btn-submit, .btn-form').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn-primary, .btn-secondary, .btn-call, .btn-whatsapp, .btn-submit, .btn-form {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Parallax effect - DISABLED FOR PERFORMANCE

// Loading animation - DISABLED FOR PERFORMANCE

// Validate phone number format
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.removeAttribute('disabled');
    input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                e.target.value = value;
            } else if (value.length <= 6) {
                e.target.value = value.slice(0, 3) + ' ' + value.slice(3);
            } else {
                e.target.value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
            }
        }
    });
});

// Set minimum date for appointment to today
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Add active state to current section in navbar
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active-link');
        } else {
            navLink?.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// Add active link style
const activeLinkStyle = document.createElement('style');
activeLinkStyle.textContent = `
    .nav-links a.active-link {
        background: rgba(255, 255, 255, 0.2);
        border-bottom: 2px solid var(--accent);
    }
`;
document.head.appendChild(activeLinkStyle);

// Auto-send to both WhatsApp and Email
function sendAppointmentData(name, phone, email, date, treatment, concern) {
    // Format WhatsApp message
    const whatsappMessage = `*New Appointment Request*%0A%0A` +
        `*Name:* ${name}%0A` +
        `*Phone:* ${phone}%0A` +
        `*Email:* ${email}%0A` +
        `*Preferred Date:* ${date}%0A` +
        `*Treatment Type:* ${treatment}%0A` +
        `*Health Concern:* ${concern}`;
    
    // Open WhatsApp in new tab
    window.open(`https://wa.me/923488628969?text=${whatsappMessage}`, '_blank');
}

// Ensure form inputs are always enabled
const formInputs = document.querySelectorAll('#appointmentForm input, #appointmentForm select, #appointmentForm textarea');
formInputs.forEach(input => {
    input.removeAttribute('disabled');
    input.removeAttribute('readonly');
    input.style.pointerEvents = 'auto';
});

console.log('Healthcare Center Website Loaded Successfully!');

// Typing Animation
const typingText = document.querySelector('.typing-text');
const textArray = [
    'Allopathic Medical Care in Multan',
    'International Homeopathic Treatment',
    'Expert Medical Consultation',
    'Available Every Tuesday'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const currentText = textArray[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeText, typeSpeed);
}

if (typingText) {
    setTimeout(typeText, 1000);
}
