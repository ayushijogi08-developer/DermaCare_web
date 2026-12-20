/**
 * Conditions & procedures shown in the "Conditions we treat" section.
 * General education only. Have Dr. Shruti review the wording before publishing.
 * To add or edit an item, change it here; the section updates by itself.
 */

// group: 'skin' | 'hair' | 'nails'
export const conditions = [
  {
    id: 'rashes', group: 'skin', name: 'Skin rashes',
    summary: 'Red, itchy or bumpy patches that appear on the skin.',
    causes: ['Infections (viral, bacterial or fungal)', 'Allergies', 'Side effects of medicines', 'Insect bites, plants or chemicals'],
    symptoms: ['Red or darker patches and bumps', 'Itching or burning', 'Small blisters or fluid-filled spots'],
    seeDoctor: 'A rash with fever, one that spreads fast, or one that blisters or hurts.',
  },
  {
    id: 'urticaria', group: 'skin', name: 'Hives (Urticaria)',
    summary: 'Raised, itchy welts that come and go within hours.',
    causes: ['Allergy to food, medicine, dust or insect bites', 'Infections', 'Heat, cold or pressure', 'Stress'],
    symptoms: ['Itchy raised welts that move around', 'Swelling of lips or eyelids', 'Welts that fade in a day but return'],
    seeDoctor: 'Hives with swelling of the face, or trouble breathing, need urgent care.',
  },
  {
    id: 'shingles', group: 'skin', name: 'Shingles',
    summary: 'A painful blistering rash on one side of the body, caused by the chickenpox virus waking up again.',
    causes: ['The chickenpox virus (varicella-zoster) returning when immunity is low', 'More common with age, illness or stress'],
    symptoms: ['Burning pain on one side before the rash', 'Clusters of blisters after 2 to 3 days', 'Scabs form in about a week'],
    seeDoctor: 'Early treatment works best. A rash near the eye needs urgent care.',
  },
  {
    id: 'ringworm', group: 'skin', name: 'Ringworm (fungal infection)',
    summary: 'An itchy, ring-shaped patch caused by a fungus.',
    causes: ['Fungus that grows on warm, damp skin', 'Sharing clothes, towels or combs', 'Contact with infected pets'],
    symptoms: ['Ring-shaped red patch with a clearer centre', 'Scaly edges', 'Itching, often in groin, underarms or scalp'],
    seeDoctor: 'If it keeps coming back or does not improve with creams from the chemist.',
  },
  {
    id: 'vitiligo', group: 'skin', name: 'Vitiligo (white patches)',
    summary: 'Loss of skin colour in patches because pigment cells stop working.',
    causes: ['The body\u2019s own immune system affecting pigment cells', 'Runs in some families', 'Sometimes starts after stress or skin injury'],
    symptoms: ['Pale or white patches on fingers, lips, elbows or knees', 'No pain or itching', 'Hair in the patch may turn white'],
    seeDoctor: 'Starting early gives the best chance of control. Protect patches from strong sun.',
  },
  {
    id: 'psoriasis', group: 'skin', name: 'Psoriasis',
    summary: 'A long-term condition where skin cells build up too quickly and form scaly patches.',
    causes: ['Immune system and family history', 'Triggers: stress, infections, some medicines, dry cold weather'],
    symptoms: ['Red thick patches with silvery scales', 'Itching or burning', 'Often on elbows, knees and scalp', 'Sometimes joint pain'],
    seeDoctor: 'Joint pain or stiffness along with the skin patches.',
  },
  {
    id: 'warts', group: 'skin', name: 'Warts',
    summary: 'Small rough growths caused by the HPV virus.',
    causes: ['HPV virus spread by touch', 'Tiny cuts in the skin', 'Damp shared surfaces'],
    symptoms: ['Rough small growths on hands, feet, face or neck', 'Tiny black dots inside', 'Can spread to nearby skin'],
    seeDoctor: 'Warts that spread, hurt, bleed or keep returning.',
    help: 'Removal with electrocautery or radiocautery',
  },
  {
    id: 'lipoma', group: 'skin', name: 'Lipoma (fatty lump)',
    summary: 'A soft, slow-growing lump of fat under the skin. Usually harmless.',
    causes: ['Exact cause is unknown', 'Often runs in families', 'Most common between 40 and 60 years'],
    symptoms: ['Soft, rubbery lump that moves under the finger', 'Usually painless', 'Grows slowly on neck, shoulders, back or thighs'],
    seeDoctor: 'A lump that grows fast, is hard or painful should be checked.',
    help: 'Minor skin surgery',
  },
  {
    id: 'cracked-heels', group: 'skin', name: 'Cracked heels',
    summary: 'Dry, hard skin on the heels that splits into cracks.',
    causes: ['Dry skin, especially in winter', 'Standing for long or walking barefoot', 'Very hot water baths', 'Diabetes, thyroid problems or skin conditions'],
    symptoms: ['Rough, thick skin around the heel', 'Cracks that can hurt', 'Bleeding in deep cracks'],
    seeDoctor: 'Deep, painful or bleeding cracks, or if you have diabetes.',
  },
  {
    id: 'sweating', group: 'skin', name: 'Excessive sweating',
    summary: 'Sweating much more than the body needs, often on hands, feet or underarms.',
    causes: ['Overactive sweat glands', 'Heat, stress or spicy food', 'Sometimes thyroid problems, menopause or medicines'],
    symptoms: ['Constantly wet palms or soles', 'Clothes soaked through', 'Sweating even when cool and calm'],
    seeDoctor: 'Sudden new heavy sweating, or sweating at night with weight loss.',
    help: 'Iontophoresis for hands and feet',
  },
  {
    id: 'leprosy', group: 'skin', name: 'Leprosy (Hansen\u2019s disease)',
    summary: 'A bacterial infection of skin and nerves that is curable, especially when found early.',
    causes: ['Bacteria (Mycobacterium leprae)', 'Spreads slowly through close, long contact with an untreated person'],
    symptoms: ['Pale or reddish patches, often with loss of feeling', 'Numbness in hands or feet', 'Weak muscles'],
    seeDoctor: 'Any patch that has lost feeling should be checked soon. Early treatment prevents lasting damage.',
  },
  {
    id: 'nails', group: 'nails', name: 'Nail problems',
    summary: 'Thick, discoloured, brittle or painful nails.',
    causes: ['Fungal infection', 'Injury to the nail', 'Psoriasis or other skin conditions', 'Low nutrients'],
    symptoms: ['Yellow, white or dark nails', 'Thick or crumbling nails', 'Ridges, or nail lifting from the bed'],
    seeDoctor: 'Nails that change colour, hurt, or do not grow back normally.',
  },
  {
    id: 'hair-fall', group: 'hair', name: 'Hair fall',
    summary: 'More hair shedding than usual, or hair slowly getting thinner.',
    causes: ['Low iron or vitamin D', 'Thyroid or hormone changes', 'Stress, illness or crash diets', 'Harsh hair products'],
    symptoms: ['More hair on the comb or pillow', 'Wider parting', 'Scalp showing through'],
    seeDoctor: 'Shedding that lasts more than 2 to 3 months.',
    help: 'Scalp check with a dermatoscope, and PRP when suitable',
  },
  {
    id: 'dandruff', group: 'hair', name: 'Dandruff',
    summary: 'Flaking and itching of the scalp (seborrhoeic dermatitis).',
    causes: ['A yeast (Malassezia) living on the scalp', 'Oily scalp', 'Washing hair too rarely', 'Stress'],
    symptoms: ['White or yellow flakes', 'Itchy scalp', 'Flaking in eyebrows or beside the nose'],
    seeDoctor: 'If anti-dandruff shampoo does not help after a few weeks.',
  },
  {
    id: 'alopecia-areata', group: 'hair', name: 'Patchy hair loss (Alopecia areata)',
    summary: 'Sudden round bald patches on the scalp or beard.',
    causes: ['The immune system affecting hair roots', 'Runs in some families', 'Stress may trigger it'],
    symptoms: ['Smooth, round bald patches', 'Usually no itching or pain', 'Can affect eyebrows or beard'],
    seeDoctor: 'See a doctor early. Hair often regrows with the right treatment.',
  },
  {
    id: 'greying', group: 'hair', name: 'Early greying of hair',
    summary: 'Grey or white hair appearing at a young age.',
    causes: ['Family history', 'Low vitamin B12 or other nutrients', 'Thyroid problems', 'Smoking and stress'],
    symptoms: ['Grey or white strands before the age of 30'],
    seeDoctor: 'Sudden greying, or greying with tiredness or other symptoms.',
  },
  {
    id: 'facial-hair', group: 'hair', name: 'Unwanted facial hair',
    summary: 'Thick, dark hair on the lip, chin or cheeks, mainly in women.',
    causes: ['Hormone changes such as PCOD/PCOS', 'Family history', 'Some medicines and contraceptive pills'],
    symptoms: ['Coarse dark hair on lip, chin or cheeks', 'Sometimes irregular periods or acne'],
    seeDoctor: 'Fast new growth, or growth with irregular periods.',
    help: 'Diode laser hair reduction',
  },
];

export const procedures = [
  { id: 'chemical-peel', icon: 'Droplets', name: 'Chemical peeling', text: 'A medical solution lifts away dead surface skin to reduce tan, marks and dullness and reveal fresher skin.' },
  { id: 'vampire-facelift', icon: 'Syringe', name: 'Vampire facelift (PRP facial)', text: 'Uses growth factors from your own blood plasma to improve glow, texture and tired-looking skin.' },
  { id: 'dermaroller', icon: 'Layers', name: 'Dermaroller (microneedling)', text: 'Very fine needles create tiny channels that wake up collagen. Used for scars and texture, and on the scalp to support hair growth.' },
  { id: 'resurfacing', icon: 'Sparkles', name: 'Facial resurfacing', text: 'Controlled treatment that smooths uneven texture and surface marks for a more even look.' },
  { id: 'oxy-derma-facial', icon: 'Waves', name: 'Oxy facial and derma facial', text: 'Doctor-supervised facials that cleanse, hydrate and refresh the skin without harsh scrubbing.' },
  { id: 'co2-laser', icon: 'Zap', name: 'CO2 laser', text: 'Targets acne scars (pits), small raised spots and skin growths with precise laser energy.' },
  { id: 'diode-laser', icon: 'Zap', name: 'Diode laser', text: 'Reduces unwanted body and facial hair over a series of sessions.' },
  { id: 'qs-nd-yag', icon: 'Zap', name: 'QS Nd:YAG laser', text: 'Used for moles, dark spots, melasma and pigmentation, with settings chosen for your skin tone.' },
  { id: 'skin-surgery', icon: 'Scissors', name: 'Skin surgery', text: 'Electrocautery and radiocautery to remove warts, small lumps and other minor skin growths.' },
  { id: 'iontophoresis', icon: 'Activity', name: 'Iontophoresis', text: 'A gentle electrical treatment that reduces heavy sweating of the hands and feet.' },
];
