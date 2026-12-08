const servicesInOriginalOrder = [
  {
    id: 'consultation',
    title: 'Fertility Consultation',
    short: 'A gentle first step — comprehensive evaluation for couples beginning their journey.',
    description:
      'Confidential one-on-one consultations with Dr. Gayathiri to assess medical history, hormonal balance and lifestyle factors. We design a personalized roadmap before any treatment begins.',
    whatToExpect: [
      'Detailed medical history & lifestyle review',
      'Ultrasound & hormonal screening',
      'Personalized treatment roadmap',
      'Emotional counselling support',
    ],
    icon: 'Stethoscope',
    category: 'Fertility Treatments',
    price: null,
  },
  {
    id: 'iui',
    title: 'IUI Treatment',
    short: 'Intra-Uterine Insemination — a minimally invasive first-line option.',
    description:
      'A precise, comfortable IUI procedure performed in a calm environment, with continuous monitoring to maximize success rates while minimizing emotional and physical stress.',
    whatToExpect: [
      'Cycle tracking & ovulation induction',
      'Same-day procedure, minimal discomfort',
      'Two-week supportive monitoring',
      'Counselling at every milestone',
    ],
    icon: 'HeartPulse',
    category: 'Fertility Treatments',
    price: null,
  },
  {
    id: 'ivf',
    title: 'IVF & ART',
    short: 'Advanced In-Vitro Fertilization and Assisted Reproductive Technologies.',
    description:
      'State-of-the-art IVF, ICSI, frozen embryo transfer and donor programs — delivered with a deeply personal approach. Every protocol is tailored to your body and your story.',
    whatToExpect: [
      'Ovarian stimulation with safe protocols',
      'In-house embryology lab',
      'Embryo transfer & cryopreservation',
      'Long-term post-care support',
    ],
    icon: 'Sparkles',
    category: 'Fertility Treatments',
    price: null,
  },
  {
    id: 'laparoscopy',
    title: 'Laparoscopic Surgery',
    short: 'Minimally invasive gynaecological surgery with rapid recovery.',
    description:
      'Diagnostic and therapeutic laparoscopy for fibroids, endometriosis, ovarian cysts and tubal disorders — performed with precision instruments and a focus on fertility preservation.',
    whatToExpect: [
      'Day-care or short hospital stay',
      'Small incisions, faster healing',
      'Fertility-preserving techniques',
      'Pre & post-op counselling',
    ],
    icon: 'Scissors',
    category: 'General Surgery',
    price: null,
  },
  {
    id: 'prenatal',
    title: 'Prenatal Care',
    short: 'Compassionate antenatal care from first heartbeat to delivery.',
    description:
      'Holistic prenatal monitoring including routine scans, nutritional counselling, mental wellness and birthing classes — so every mother feels supported, informed and confident.',
    whatToExpect: [
      'Trimester-wise checkups & scans',
      'Nutrition & wellness guidance',
      'High-risk pregnancy expertise',
      'Birthing & lactation support',
    ],
    icon: 'Baby',
    category: 'Prenatal Care',
    price: null,
  },
  {
    id: 'orthopedic',
    title: 'Orthopedic Care',
    short: 'Specialist orthopedic consultation for bone, joint and spine concerns.',
    description:
      'A community-first orthopedic clinic for bone, joint and spine concerns. From sports injuries to age-related arthritis, our specialists offer evidence-based care without the premium tag.',
    whatToExpect: [
      'Orthopedic consultation',
      'Digital X-ray & diagnostics',
      'Physiotherapy referrals',
      'Joint & spine sub-specialty care',
    ],
    icon: 'Bone',
    category: 'Orthopedics',
    price: null,
  },
  {
    id: 'icu',
    title: 'Intensive Care Unit (ICU)',
    short: 'Round-the-clock critical care for life-threatening conditions.',
    description:
      'A fully equipped Intensive Care Unit led by Dr. Ramji, Chief Intensivist & Head of the Anaesthesia Department, staffed 24/7 by experienced critical care nurses and on-call specialists. Designed for patients requiring continuous monitoring and life-support after surgery, trauma or acute medical events.',
    whatToExpect: [
      'Multi-parameter cardiac & respiratory monitoring',
      'Ventilator and oxygen support',
      'Sepsis and shock management protocols',
      'Family counselling at every shift change',
    ],
    icon: 'Activity',
    category: 'Critical Care',
    price: null,
  },
  {
    id: 'dialysis',
    title: 'Dialysis (Dialysis Centre)',
    short: 'Comfortable, supervised dialysis with a Nephrology safety net.',
    description:
      'Our in-house i have noticed sDialysis Centre offers scheduled haemodialysis sessions in a clean, calm setting — backed by Dr. P. Vathsalyan and a trained renal nursing team. Suitable for chronic kidney disease patients and acute renal failure stabilisation.',
    whatToExpect: [
      'Single-use, sterile dialysis kits',
      'Pre-session nephrology review',
      'Comfortable reclining stations',
      'Insurance-friendly billing',
    ],
    icon: 'Droplet',
    category: 'Critical Care',
    price: null,
  },
  {
    id: 'emergency-ward',
    title: 'Emergency Ward',
    short: 'A dedicated emergency reception that never closes.',
    description:
      'A 24/7 emergency ward led by Dr. Sultan, Senior Emergency Physician and Head of Emergency & Casualty, with rapid triage, on-call multi-specialty consultants and ambulance coordination. From road-traffic injuries to cardiac events and obstetric emergencies — we stabilise first, talk costs later.',
    whatToExpect: [
      'Triage within minutes of arrival',
      'On-call specialists across 11 disciplines',
      'Ambulance dispatch available on-site',
      'Direct transfer to ICU when required',
    ],
    icon: 'Siren',
    category: 'Critical Care',
    price: null,
  },
  {
    id: 'midnight-clinic',
    title: 'Midnight Clinic',
    short: 'A late-night OPD for families who simply cannot wait till morning.',
    description:
      'Our Midnight Clinic runs from 10:00 PM to 2:00 AM, every day, to handle non-emergency consultations for working families, shift workers and parents of young children — when the rest of the town is closed but the question cannot wait.',
    whatToExpect: [
      'Walk-in friendly, no prior booking needed',
      'General medicine + paediatric cover',
      'Pharmacy and basic diagnostics open',
      'Direct hand-off to Emergency Ward if needed',
    ],
    icon: 'MoonStar',
    category: 'Critical Care',
    price: null,
  },
  {
    id: 'poison-control',
    title: 'Poison Control & Emergency Care',
    short: 'Immediate response for poisoning, bites and other urgent toxic exposure cases.',
    description:
      'A focused emergency pathway for suspected poisoning, animal bites, chemical exposure and other time-sensitive incidents, supported by rapid triage and specialist coordination.',
    whatToExpect: [
      'Rapid triage and stabilisation',
      'Immediate toxicology guidance',
      'Coordinated emergency transfer if needed',
      'Supportive family communication at every step',
    ],
    icon: 'ShieldCheck',
    category: 'Emergency Care',
    price: null,
  },
  {
    id: 'pharmacy',
    title: '24/7 Pharmacy',
    short: 'Round-the-clock access to essential medicines and prescription support.',
    description:
      'Our pharmacy remains available day and night so patients can receive urgent medicines, discharge medications and routine prescriptions without delay.',
    whatToExpect: [
      'Prescription dispensing at all hours',
      'Common emergency and chronic-care medicines',
      'Support for in-patient and discharge needs',
      'Medication guidance from trained staff',
    ],
    icon: 'Pill',
    category: 'Facilities',
    price: null,
  },
  {
    id: 'lab-services',
    title: '24/7 Blood Test Laboratory',
    short: 'Fast pathology support for diagnosis, monitoring and urgent medical decisions.',
    description:
      'A fully equipped pathology service that supports quick blood work for emergency cases, routine screening and ongoing treatment follow-up.',
    whatToExpect: [
      'Prompt blood sample collection',
      'Timely reports for clinical decisions',
      'Support for follow-up and discharge planning',
      'Reliable diagnostics for acute and chronic needs',
    ],
    icon: 'FlaskConical',
    category: 'Diagnostics',
    price: null,
  },
  {
    id: 'digital-xray',
    title: '24/7 Digital X-Ray',
    short: 'Immediate imaging for trauma, fractures and urgent assessment.',
    description:
      'Digital radiology is available around the clock to help clinicians evaluate injuries and acute conditions quickly, with clear imaging and faster workflow.',
    whatToExpect: [
      'Same-day imaging for urgent cases',
      'Clear digital reports for faster review',
      'Support for fractures, trauma and chest concerns',
      'Easy coordination with specialists and follow-up care',
    ],
    icon: 'Stethoscope',
    category: 'Diagnostics',
    price: null,
  },
  {
    id: 'womens-health',
    title: 'Women’s Health & Gynaecology',
    short: 'Gentle, comprehensive care for women at every life stage.',
    description:
      'From preventive screening to fertility support and gynaecological treatment, our team offers attentive care with a strong focus on comfort, privacy and long-term wellbeing.',
    whatToExpect: [
      'Routine wellness and screening consultations',
      'Fertility and reproductive health support',
      'Surgical and non-surgical treatment options',
      'Personalised follow-up and counselling',
    ],
    icon: 'Sparkles',
    category: 'Women & Child Care',
    price: null,
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    short: 'Child-focused care for infants, children and young families.',
    description:
      'A warm, family-centred paediatric care approach for common illnesses, growth concerns, vaccinations and wellness support.',
    whatToExpect: [
      'Care for infants and children of all ages',
      'Routine growth and development monitoring',
      'Prompt support for acute childhood illnesses',
      'Parental guidance and follow-up support',
    ],
    icon: 'Baby',
    category: 'Women & Child Care',
    price: null,
  },
  {
    id: 'general-medicine',
    title: 'General Medicine',
    short: 'Comprehensive primary care for everyday illnesses and chronic conditions.',
    description:
      'Our general medicine services cover common illnesses, long-term disease management and preventive health checks with a patient-first approach.',
    whatToExpect: [
      'Consultation for acute and chronic illness',
      'Regular health monitoring and follow-up',
      'Lifestyle and disease prevention guidance',
      'Referral to specialists when required',
    ],
    icon: 'Stethoscope',
    category: 'General Medicine',
    price: null,
  },
  {
    id: 'physiotherapy',
    title: 'Physiotherapy & Rehabilitation',
    short: 'Recovery-focused rehabilitation for movement, pain and post-surgical healing.',
    description:
      'A structured rehabilitation programme designed to support healing after surgery, injury or chronic pain with guided movement and functional recovery.',
    whatToExpect: [
      'Post-operative rehabilitation guidance',
      'Pain and mobility-focused therapy plans',
      'Steady progress tracking',
      'Support for return to daily activity',
    ],
    icon: 'Activity',
    category: 'Rehabilitation',
    price: null,
  },
  {
    id: 'cardiovascular-care',
    title: 'Cardiovascular Health',
    short: 'Preventive and specialist care for heart health and vascular concerns.',
    description:
      'Comprehensive cardiac assessment and follow-up care for hypertension, heart disease risk and ongoing cardiovascular wellness.',
    whatToExpect: [
      'Heart health screening and consultation',
      'Long-term disease monitoring',
      'Lifestyle and medication guidance',
      'Referral pathways for advanced cardiac care',
    ],
    icon: 'HeartPulse',
    category: 'Cardiology',
    price: null,
  },
  {
    id: 'pulmonary-care',
    title: 'Pulmonary Health',
    short: 'Support for breathing health, asthma, chronic cough and respiratory recovery.',
    description:
      'Specialist respiratory care for patients managing asthma, chronic lung conditions, infection recovery and breathing-related concerns.',
    whatToExpect: [
      'Respiratory assessment and counselling',
      'Support for asthma and COPD care',
      'Follow-up for chronic lung concerns',
      'Coordinated referrals when needed',
    ],
    icon: 'Stethoscope',
    category: 'Pulmonology',
    price: null,
  },
  {
    id: 'ent-care',
    title: 'ENT Surgery & Care',
    short: 'Treatment for ear, nose and throat concerns with surgical and non-surgical options.',
    description:
      'Specialist ENT care for sinus, throat, hearing and airway concerns, including surgical treatment when appropriate.',
    whatToExpect: [
      'Consultation for ear, nose and throat symptoms',
      'Diagnostic support for chronic concerns',
      'Medical and surgical care pathways',
      'Personalised recovery planning',
    ],
    icon: 'Stethoscope',
    category: 'ENT',
    price: null,
  },
  {
    id: 'joint-replacement',
    title: 'Bone & Joint Replacement Surgery',
    short: 'Joint replacement care for pain relief, mobility and long-term quality of life.',
    description:
      'Precision surgical support for knees, hips and other joints when conservative care is no longer enough for pain and mobility limitation.',
    whatToExpect: [
      'Comprehensive pre-op assessment',
      'Structured surgical planning',
      'Recovery and rehabilitation coordination',
      'Long-term follow-up and support',
    ],
    icon: 'Bone',
    category: 'Specialty Surgery',
    price: null,
  },
  {
    id: 'fracture-surgery',
    title: 'Fracture Surgery',
    short: 'Skilled surgical care for complex fractures and trauma-related bone injuries.',
    description:
      'Focused fracture management for displaced, complex or high-impact injuries, with attention to alignment, healing and recovery.',
    whatToExpect: [
      'Accurate fracture assessment',
      'Personalised operative planning',
      'Post-surgical monitoring and recovery',
      'Rehabilitation support where needed',
    ],
    icon: 'Bone',
    category: 'Specialty Surgery',
    price: null,
  },
  {
    id: 'gastro-surgery',
    title: 'Gastrointestinal Surgery',
    short: 'Specialist surgical care for digestive tract conditions and related disorders.',
    description:
      'A surgical approach for appropriate gastrointestinal conditions, including the treatment of gallbladder, bowel and related digestive issues.',
    whatToExpect: [
      'Diagnostic review before surgery',
      'Clear surgical planning',
      'Focused post-op recovery support',
      'Coordinated specialist follow-up',
    ],
    icon: 'Scissors',
    category: 'Specialty Surgery',
    price: null,
  },
  {
    id: 'hepato-surgery',
    title: 'Liver, Pancreas & Gallbladder Surgery',
    short: 'Advanced surgical management for complex hepatic and biliary conditions.',
    description:
      'Specialist care for conditions involving the liver, pancreas and gallbladder, delivered with a precise surgical and recovery-focused approach.',
    whatToExpect: [
      'Detailed assessment and imaging review',
      'Expert surgical planning',
      'Structured post-operative care',
      'Long-term monitoring support',
    ],
    icon: 'Scissors',
    category: 'Specialty Surgery',
    price: null,
  },
  {
    id: 'organ-transplant',
    title: 'Organ Transplant Surgery',
    short: 'Coordinated transplant support for selected patients with specialist oversight.',
    description:
      'A carefully coordinated transplant pathway for suitable candidates, with multidisciplinary review and supportive medical management.',
    whatToExpect: [
      'Comprehensive evaluation and counselling',
      'Multidisciplinary planning',
      'Care coordination across specialists',
      'Supportive follow-up and recovery planning',
    ],
    icon: 'HeartPulse',
    category: 'Specialty Surgery',
    price: null,
  },
  {
    id: 'pinhole-surgery',
    title: 'Pinhole Surgery',
    short: 'Minimally invasive surgical care designed for efficient recovery and less tissue disruption.',
    description:
      'A modern, minimally invasive approach for appropriate procedures, helping patients recover with less discomfort and faster return to routine life.',
    whatToExpect: [
      'Minimally invasive treatment planning',
      'Less invasive surgical approach',
      'Shorter recovery expectations where appropriate',
      'Close post-op support',
    ],
    icon: 'Scissors',
    category: 'Specialty Surgery',
    price: null,
  },
  {
    id: 'pediatric-surgery',
    title: 'Pediatric Surgery',
    short: 'Specialist surgical care for children with precision and reassurance.',
    description:
      'Child-focused surgical care for congenital and acute paediatric conditions, designed around comfort, safety and family support.',
    whatToExpect: [
      'Specialist paediatric surgical review',
      'Family-centred care planning',
      'Safe procedural support',
      'Recovery and follow-up guidance',
    ],
    icon: 'Baby',
    category: 'Women & Child Care',
    price: null,
  },
  {
    id: 'maternity-delivery',
    title: 'Maternity / Healthy Delivery',
    short: 'Supportive pregnancy, delivery planning and childbirth care in a calm setting.',
    description:
      'A caring maternity pathway that brings together prenatal guidance, delivery planning and attentive postnatal support for a healthier birth experience.',
    whatToExpect: [
      'Prenatal care and birth planning',
      'Delivery readiness counselling',
      'Supportive care during labour',
      'Postnatal guidance and monitoring',
    ],
    icon: 'Baby',
    category: 'Women & Child Care',
    price: null,
  },
  {
    id: 'full-body-checkup',
    title: 'Full Body Health Checkup',
    short: 'Preventive screening for early detection and peace of mind.',
    description:
      'A comprehensive health check package covering key screening points so patients can identify concerns early and plan their care proactively.',
    whatToExpect: [
      'Routine screening and baseline review',
      'Laboratory and imaging support',
      'Guidance on follow-up care',
      'Personalised preventive recommendations',
    ],
    icon: 'ShieldCheck',
    category: 'Diagnostics',
    price: null,
  },
]

const orthopedicService = servicesInOriginalOrder.find((service) => service.id === 'orthopedic')
const orderedLastIds = new Set(['iui', 'ivf', 'laparoscopy', 'prenatal'])

export const services = [
  orthopedicService,
  ...servicesInOriginalOrder.filter(
    (service) => service.id !== 'orthopedic' && !orderedLastIds.has(service.id),
  ),
  ...servicesInOriginalOrder.filter((service) => orderedLastIds.has(service.id)),
]

export const categories = [
  'Fertility Treatments',
  'General Surgery',
  'Orthopedics',
  'Prenatal Care',
  'Critical Care',
  'Emergency Care',
  'Facilities',
  'Diagnostics',
  'Women & Child Care',
  'General Medicine',
  'Rehabilitation',
  'Cardiology',
  'Pulmonology',
  'ENT',
  'Specialty Surgery',
]
