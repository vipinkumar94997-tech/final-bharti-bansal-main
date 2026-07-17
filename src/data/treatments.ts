export interface Treatment {
  slug: string;
  title: string;
  hindi: string;
  img: string;
  shortDesc: string;
  fullDesc: string;
  symptoms?: string[];
  whenToSee?: string;
}

export const treatments: Treatment[] = [
  {
    slug: "headache-migraine",
    title: "Headache & Migraine",
    hindi: "सिरदर्द और माइग्रेन",
    img: "/treatments/headache.jpg",
    shortDesc: "Personalized care, advanced diagnosis, and effective solutions for lasting relief from chronic pain.",
    fullDesc: "Headaches can be general or tension-related, while migraines are intense, one-sided, and come with nausea and sensitivity. Both need proper diagnosis and treatment. Our clinic offers comprehensive evaluation using the latest diagnostic tools to identify the root cause of your headaches and provide targeted treatment plans.",
    symptoms: ["Throbbing or pulsating pain", "Sensitivity to light and sound", "Nausea and vomiting", "Visual disturbances (aura)", "Recurring episodes"],
    whenToSee: "If you experience frequent headaches, sudden severe headache, headache with fever, or headaches that worsen over time, seek immediate neurological consultation."
  },
  {
    slug: "stroke",
    title: "Stroke",
    hindi: "आघात",
    img: "/treatments/stroke.jpg",
    shortDesc: "Superior care, quick diagnosis, and individualized recovery plans for stroke patients.",
    fullDesc: "A stroke happens when blood flow to the brain is suddenly blocked or a blood vessel bursts, causing brain cells to be deprived of oxygen and nutrients, leading to damage or death of tissue. Our team provides emergency stroke care, rehabilitation, and long-term management to ensure the best recovery outcomes.",
    symptoms: ["Sudden numbness or weakness in face, arm, or leg", "Confusion or trouble speaking", "Difficulty seeing in one or both eyes", "Severe headache with no known cause", "Trouble walking or loss of balance"],
    whenToSee: "Stroke is a medical emergency. If you notice any signs, call emergency services immediately. Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call."
  },
  {
    slug: "epilepsy",
    title: "Epilepsy",
    hindi: "मिरगी",
    img: "/treatments/epilepsy.jpg",
    shortDesc: "Precise diagnosis, individualized treatment programs, and cutting-edge therapies to successfully manage seizures.",
    fullDesc: "Epilepsy is a neurological disorder causing recurrent, unprovoked seizures — sudden, uncontrolled brain electrical disturbances altering behavior, sensations, or consciousness. With proper medication and management, most patients can lead a normal, active life. Our clinic specializes in epilepsy diagnosis, medication management, and patient education.",
    symptoms: ["Temporary confusion", "Staring spells", "Uncontrollable jerking movements", "Loss of consciousness or awareness", "Psychic symptoms such as fear or anxiety"],
    whenToSee: "If you have a seizure for the first time, seizures lasting more than 5 minutes, or seizures with breathing difficulties, seek immediate medical attention."
  },
  {
    slug: "backache",
    title: "Backache",
    hindi: "कमर दर्द",
    img: "/treatments/backache.jpg",
    shortDesc: "Expert neurological assessment and personalized treatment for chronic back pain and related conditions.",
    fullDesc: "Backache is short or long-term discomfort in the back, caused by factors like muscle strain. Management involves rest, therapy, and medical intervention for severe cases. Our neurological approach helps identify nerve-related causes of back pain and provides targeted treatment for lasting relief.",
    symptoms: ["Persistent aching or stiffness", "Sharp, localized pain", "Pain that radiates down the leg", "Inability to stand straight", "Decreased range of motion"],
    whenToSee: "Consult a neurologist if back pain persists beyond a few weeks, is severe, spreads down one or both legs, or causes weakness, numbness, or tingling."
  },
  {
    slug: "cervical-pain",
    title: "Cervical Pain",
    hindi: "सरवाइकल दर्द",
    img: "/treatments/cervical.jpg",
    shortDesc: "Advanced diagnostics and individualized treatment to reduce neck discomfort and regain movement.",
    fullDesc: "Cervical pain refers to discomfort or pain in the neck region, specifically in the cervical spine, which is the upper part of the spine comprising the seven vertebrae labeled as C1 to C7. Our comprehensive approach includes diagnosis, pain management, physiotherapy recommendations, and preventive care.",
    symptoms: ["Neck stiffness and pain", "Headache originating from the neck", "Pain radiating to shoulders or arms", "Numbness or tingling in arms", "Difficulty in neck movement"],
    whenToSee: "See a neurologist if neck pain persists, radiates to arms, is accompanied by numbness, or results from an injury."
  },
  {
    slug: "brain-diseases",
    title: "All Brain Diseases",
    hindi: "मस्तिष्क के सभी रोग",
    img: "/treatments/brain-diseases.jpg",
    shortDesc: "Comprehensive diagnosis and treatment for a wide range of brain disorders.",
    fullDesc: "Brain diseases contain a wide range of medical conditions that affect the brain's structure or function. These can include neurological, psychiatric disorders, and other health issues that impact the brain. Our clinic provides thorough evaluation and personalized treatment plans for all types of brain-related conditions.",
    symptoms: ["Persistent headaches", "Memory problems", "Mood changes", "Vision or hearing changes", "Difficulty with coordination"],
    whenToSee: "Consult a neurologist if you experience persistent neurological symptoms, sudden changes in mental function, or any concerning brain-related symptoms."
  },
  {
    slug: "spinal-cord-diseases",
    title: "All Spinal Cord Diseases",
    hindi: "रीढ़ की हड्डी के सभी रोग",
    img: "/treatments/spinal-cord.jpg",
    shortDesc: "Expert care for conditions affecting the spinal cord and central nervous system.",
    fullDesc: "Spinal cord diseases refer to a range of conditions that affect the spinal cord, a crucial part of the central nervous system. These diseases can disrupt normal functioning and communication between the brain and the rest of the body. We offer advanced diagnostics and treatment for all spinal cord conditions.",
    symptoms: ["Pain in the back or neck", "Weakness in limbs", "Numbness or tingling", "Loss of bladder or bowel control", "Difficulty walking"],
    whenToSee: "Seek immediate medical attention if you experience sudden weakness, loss of sensation, or bowel/bladder dysfunction."
  },
  {
    slug: "nerve-diseases",
    title: "All Nerve Diseases",
    hindi: "सभी तंत्रिका रोग",
    img: "/treatments/nerve.jpg",
    shortDesc: "Comprehensive diagnosis and treatment for all nerve diseases with expert care.",
    fullDesc: "Nerve diseases is a broad term that encompasses various conditions affecting the nervous system, which includes the central nervous system and the peripheral nervous system. Our clinic specializes in diagnosing and treating all types of nerve disorders with personalized treatment plans.",
    symptoms: ["Numbness or tingling", "Burning or sharp pain", "Muscle weakness", "Sensitivity to touch", "Coordination problems"],
    whenToSee: "Consult if you experience persistent numbness, unexplained pain, muscle weakness, or any nerve-related symptoms."
  },
  {
    slug: "muscle-diseases",
    title: "All Muscle Diseases",
    hindi: "मांसपेशियों के सभी रोग",
    img: "/treatments/muscle.jpg",
    shortDesc: "Specialized diagnosis and care for all muscle disorders.",
    fullDesc: "Muscle diseases cause weakness and pain due to factors like genetics, inflammation, or infections. Examples include muscular dystrophy. Treatment varies by condition. Our clinic provides thorough evaluation and personalized management plans for all muscle-related conditions.",
    symptoms: ["Progressive muscle weakness", "Muscle pain and stiffness", "Muscle cramps", "Difficulty with movement", "Fatigue"],
    whenToSee: "See a specialist if you notice progressive weakness, persistent muscle pain, or difficulty performing everyday activities."
  },
  {
    slug: "parkinsons-tremor",
    title: "Parkinson's & Tremor Disease",
    hindi: "पार्किंसंस और ट्रेमर रोग",
    img: "/treatments/parkinsons.jpg",
    shortDesc: "Expert management of Parkinson's disease and tremor conditions.",
    fullDesc: "Tremor is rhythmic, involuntary movement; Parkinson's is a neurodegenerative disorder causing movement issues due to dopamine loss in the brain. Our clinic offers comprehensive care including medication management, lifestyle guidance, and ongoing support for patients with Parkinson's and tremor disorders.",
    symptoms: ["Tremor in hands, arms, legs, or jaw", "Slowness of movement", "Stiffness of limbs and trunk", "Impaired balance and coordination", "Speech changes"],
    whenToSee: "Consult a neurologist if you notice persistent tremors, changes in handwriting, stiffness, or slowness of movement."
  },
  {
    slug: "alzheimers-memory-loss",
    title: "Alzheimer's & Loss of Memory",
    hindi: "अल्जाइमर और स्मृति हानि",
    img: "/treatments/alzheimers.jpg",
    shortDesc: "Specializing in memory disorders with precise diagnosis and individualized care.",
    fullDesc: "Alzheimer's, a neurodegenerative disorder, leads to progressive memory decline with abnormal brain proteins, influenced by age and genetics. Our clinic provides early diagnosis, medication management, cognitive therapies, and family support for patients dealing with memory loss and Alzheimer's disease.",
    symptoms: ["Memory loss affecting daily life", "Difficulty planning or solving problems", "Confusion with time or place", "Trouble understanding visual images", "Withdrawal from social activities"],
    whenToSee: "If you or a loved one experiences progressive memory loss, confusion, or difficulty with familiar tasks, seek neurological evaluation early."
  },
  {
    slug: "weakness-all-limbs",
    title: "Weakness of All 4 Limbs",
    hindi: "चारों अंगों में कमजोरी",
    img: "/treatments/weakness.png",
    shortDesc: "Comprehensive evaluation and treatment for limb weakness conditions.",
    fullDesc: "Weakness of limbs refers to a reduced strength or ability to move the arms or legs. It can manifest as a decreased ability to perform tasks that require muscle strength and coordination. Our clinic provides thorough neurological evaluation to identify the cause and develop effective treatment plans.",
    symptoms: ["Decreased strength in arms or legs", "Difficulty lifting objects", "Trouble walking or climbing stairs", "Fatigue during physical activity", "Loss of muscle mass"],
    whenToSee: "See a neurologist if you experience sudden or progressive weakness in any limbs, especially if accompanied by numbness or pain."
  },
  {
    slug: "brain-tumors",
    title: "Brain Tumors",
    hindi: "मस्तिष्क ट्यूमर",
    img: "/treatments/brain-tumor.jpg",
    shortDesc: "Expert diagnosis and management of brain tumors with personalized care.",
    fullDesc: "A brain tumor is an abnormal cell growth in the brain. It can be benign or malignant, originating in the brain or spreading from elsewhere. Symptoms include headaches and neurological changes. Our clinic provides advanced diagnostic evaluation and coordinates comprehensive treatment plans.",
    symptoms: ["New onset or change in headache patterns", "Gradual loss of sensation or movement", "Vision problems", "Speech difficulties", "Seizures in someone without seizure history"],
    whenToSee: "Seek immediate evaluation if you experience new persistent headaches, vision changes, seizures, or progressive neurological symptoms."
  },
  {
    slug: "acute-spinal-cord-injury",
    title: "Acute Spinal Cord Injury",
    hindi: "तीव्र रीढ़ की हड्डी में चोट",
    img: "/treatments/spinal-injury.jpg",
    shortDesc: "Emergency care and rehabilitation for spinal cord injuries.",
    fullDesc: "Acute Spinal Cord Injury (SCI) is sudden damage to the spinal cord, causing functional impairments. It results from trauma, leading to loss of sensation, motor function, and other vital functions. Our team provides emergency evaluation, treatment, and long-term rehabilitation support.",
    symptoms: ["Loss of movement", "Loss of or altered sensation", "Loss of bladder or bowel control", "Exaggerated reflex activities or spasms", "Pain or intense stinging sensation"],
    whenToSee: "Spinal cord injury is a medical emergency. Seek immediate medical attention after any significant trauma to the head, neck, or back."
  },
  {
    slug: "muscular-dystrophy",
    title: "Muscular Dystrophy",
    hindi: "मांसपेशीय दुर्विकास",
    img: "/treatments/muscular-dystrophy.jpg",
    shortDesc: "Genetic muscle disorder management with specialized care plans.",
    fullDesc: "Muscular dystrophy is a genetic disorder causing progressive muscle weakness and degeneration due to mutations in muscle-related genes, potentially affecting mobility and overall health. Our clinic provides genetic counseling, symptom management, and comprehensive care plans.",
    symptoms: ["Progressive muscle weakness", "Frequent falls", "Difficulty rising from a lying or sitting position", "Trouble running and jumping", "Waddling gait"],
    whenToSee: "Consult a specialist if you notice progressive muscle weakness, frequent falls, or difficulty with motor activities, especially in children."
  },
  {
    slug: "myasthenia-gravis",
    title: "Myasthenia Gravis",
    hindi: "मियासथीनिया ग्रेविस",
    img: "/treatments/myasthenia.jpg",
    shortDesc: "Autoimmune muscle weakness management with expert neurological care.",
    fullDesc: "Myasthenia Gravis is an autoimmune condition causing muscle weakness, primarily targeting the face and eyes. While there is no cure, treatments effectively manage symptoms. Regular check-ups are essential for optimal management. Our clinic provides comprehensive diagnostic evaluation and ongoing treatment.",
    symptoms: ["Drooping of one or both eyelids", "Double vision", "Difficulty speaking or swallowing", "Weakness in arms or legs", "Fatigue that worsens with activity"],
    whenToSee: "See a neurologist if you experience drooping eyelids, double vision, difficulty swallowing, or muscle weakness that improves with rest."
  },
];
