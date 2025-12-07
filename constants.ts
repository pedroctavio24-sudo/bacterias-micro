
import { BacteriaInfo, BacteriaType, QuizTopic } from './types';

export const BACTERIA_DATA: Record<BacteriaType, BacteriaInfo> = {
  // --- UPPER RESPIRATORY (Source: PDF 1) ---
  [BacteriaType.S_PYOGENES]: {
    name: BacteriaType.S_PYOGENES,
    morphology: "Cocos Gram (+) en cadenas largas, β-hemólisis, catalasa (-), sensible a bacitracina",
    type: "Estricto",
    epidemiology: "Adquirido en comunidad (contacto directo). Más probable en escuelas, guarderías, hacinamiento. Afecta niños, adolescentes, adultos jóvenes.",
    virulenceFactors: "Proteína M (antifagocítica), estreptolisinas O y S, hialuronidasa, estreptoquinasa",
    clinicalManifestations: "Faringitis aguda, amigdalitis, celulitis facial",
    complications: "Supurativas: Abscesos. No supurativas: Fiebre reumática, glomerulonefritis",
    classification: "Ambas (depende del curso clínico)",
    treatment: "Penicilina V (10 días); Azitromicina o clindamicina si alergia; Penicilina G IV en casos graves"
  },
  [BacteriaType.S_PNEUMONIAE]: {
    name: BacteriaType.S_PNEUMONIAE,
    morphology: "Diplococos Gram (+) lanceolados, α-hemólisis, cápsula (97 serotipos), sensible a optoquina",
    type: "Estricto",
    epidemiology: "Comunidad, portadores nasofaríngeos. Riesgo: <2 años, >65 años, EPOC, alcoholismo, asplenia. Guarderías, residencias.",
    virulenceFactors: "Cápsula (antifagocítica), neumolisina, autolisinas",
    clinicalManifestations: "Otitis media, sinusitis, neumonía (típica: fiebre alta, tos productiva, dolor pleurítico)",
    complications: "Mastoiditis, meningitis, bacteriemia, derrame pleural, empiema",
    classification: "Supurativo",
    diagnosis: "Antígeno urinario, hemocultivos, Gram de esputo",
    treatment: "Amoxicilina (altas dosis); Amoxicilina-clavulánico si resistencia; Ceftriaxona en casos graves/meningitis."
  },
  [BacteriaType.H_INFLUENZAE]: {
    name: BacteriaType.H_INFLUENZAE,
    morphology: "Cocobacilo Gram (-), requiere factores X y V. Tipo b más virulento (cápsula).",
    type: "Estricto",
    epidemiology: "Comunidad. Fumadores, EPOC, niños no vacunados (Hib). Guarderías.",
    virulenceFactors: "Cápsula polisacárida (tipo b), lipooligosacárido, adhesinas, producción de β-lactamasas",
    clinicalManifestations: "Otitis media, sinusitis, epiglotitis, conjuntivitis purulenta, bronquitis aguda, neumonía",
    complications: "Meningitis (en niños), septicemia",
    classification: "Supurativo",
    diagnosis: "Cultivo, aglutinación en látex, PCR",
    treatment: "Amoxicilina-clavulánico; Ceftriaxona en casos graves; Vacuna Hib para prevención"
  },
  [BacteriaType.M_CATARRHALIS]: {
    name: BacteriaType.M_CATARRHALIS,
    morphology: "Diplococos Gram (-), oxidasa (+), productor de beta-lactamasas",
    type: "Oportunista",
    epidemiology: "Comunidad; microbiota nasofaríngea en predispuetos. Ambientes hospitalarios, pacientes con EPOC, niños, ancianos.",
    virulenceFactors: "Beta-lactamasas (resistencia a penicilinas), adhesinas",
    clinicalManifestations: "Otitis media, sinusitis, bronquitis crónica",
    complications: "Raras complicaciones sistémicas",
    classification: "Supurativo",
    treatment: "Amoxicilina-clavulánico, macrólidos"
  },

  // --- LOWER RESPIRATORY (Source: PDF 2) ---
  [BacteriaType.S_AUREUS]: {
    name: BacteriaType.S_AUREUS,
    morphology: "Cocos Gram (+), en racimos. MRSA/MSSA",
    type: "Oportunista",
    epidemiology: "Pacientes post-viral (influenza), hospitalizados, UCI. NAH, NAV, Inmunocomprometidos.",
    virulenceFactors: "Toxinas (PVL), enzimas proteolíticas, resistencia antibiótica (MRSA)",
    clinicalManifestations: "Neumonía necrotizante, abscesos pulmonares, empiema",
    complications: "Sepsis, shock séptico, mortalidad elevada",
    classification: "Supurativo",
    diagnosis: "Cultivo, Gram, hemocultivo, pruebas de sensibilidad",
    treatment: "MSSA: Cloxacilina/Cefazolina; MRSA: Vancomicina, Linezolid"
  },
  [BacteriaType.L_PNEUMOPHILA]: {
    name: BacteriaType.L_PNEUMOPHILA,
    morphology: "Bacilos Gram (-), intracelulares, pleomórficos",
    type: "Estricto ambiental",
    epidemiology: ">50 años, fumadores, inmunosupresión. Sobrevive en ambientes acuáticos.",
    virulenceFactors: "Resistencia a fagocitos, producción de enzimas citotóxicas",
    clinicalManifestations: "Neumonía grave (Legionelosis), síntomas GI, hiponatremia, fiebre de Pontiac",
    complications: "Insuficiencia respiratoria, SDRA",
    classification: "No supurativo",
    diagnosis: "Antígeno urinario (serotipo 1), cultivo especial, PCR",
    treatment: "Fluoroquinolonas (levofloxacino), macrólidos + rifampicina"
  },
  [BacteriaType.M_PNEUMONIAE]: {
    name: BacteriaType.M_PNEUMONIAE,
    morphology: "Bacteria sin pared celular, pleomórfica",
    type: "Estricto atípico",
    epidemiology: "Adultos jóvenes, brotes comunitarios.",
    virulenceFactors: "Adhesina P1, extracelular, transmisión por gotitas",
    clinicalManifestations: "Neumonía atípica: tos seca prolongada, síntomas extrapulmonares (eritema multiforme, anemia)",
    complications: "Infecciones prolongadas, brotes epidémicos",
    classification: "No supurativo",
    diagnosis: "Serología (IgM), PCR en tiempo real",
    treatment: "Macrólidos (azitromicina, claritromicina), doxiciclina, fluoroquinolonas"
  },
  [BacteriaType.C_PNEUMONIAE]: {
    name: BacteriaType.C_PNEUMONIAE,
    morphology: "Bacteria intracelular obligada",
    type: "Estricto atípico",
    epidemiology: "Adultos jóvenes, infecciones recurrentes. NAC, Inmunocomprometidos.",
    virulenceFactors: "Ciclo bipásico (cuerpos elementales y reticulados), persistencia intracelular",
    clinicalManifestations: "Neumonía atípica leve, curso prolongado, reinfecciones frecuentes",
    complications: "Bronquitis crónica, infecciones persistentes",
    classification: "No supurativo",
    diagnosis: "Serología (IgG, IgM), PCR",
    treatment: "Macrólidos, doxiciclina, fluoroquinolonas"
  },

  // --- CNS (Mapped to new structure) ---
  [BacteriaType.N_MENINGITIDIS]: {
    name: BacteriaType.N_MENINGITIDIS,
    morphology: "Diplococos Gram (-) intra/extracelulares. Capsulado.",
    type: "Estricto",
    epidemiology: "Adolescentes, adultos jóvenes. Hacinamiento (cuarteles, universidades).",
    virulenceFactors: "Cápsula polísacárida, Lipooligosacárido (LOS - Endotoxina), Proteasas IgA",
    clinicalManifestations: "Meningitis aguda, Meningococcemia (Sepsis fulminante), Púrpura/Petequias.",
    complications: "Síndrome de Waterhouse-Friderichsen, Shock, CID, Déficit neurológico.",
    classification: "Supurativo (LCR turbio)",
    diagnosis: "Gram LCR, Cultivo, PCR, Antígeno látex.",
    treatment: "Ceftriaxona IV. Profilaxis: Rifampicina."
  },
  [BacteriaType.S_AGALACTIAE]: {
    name: BacteriaType.S_AGALACTIAE,
    morphology: "Cocos Gram (+) en cadenas. Grupo B de Lancefield.",
    type: "Oportunista / Estricto en neonato",
    epidemiology: "Neonatos (transmisión vertical), Embarazadas, Ancianos/Diabéticos.",
    virulenceFactors: "Cápsula (sialic acid) previene opsonización.",
    clinicalManifestations: "Sepsis neonatal, Meningitis neonatal, Neumonía.",
    complications: "Mortalidad neonatal, secuelas neurológicas.",
    classification: "Supurativo",
    diagnosis: "Cultivo (vaginal/rectal), Hemocultivo, LCR.",
    treatment: "Ampicilina + Gentamicina (Neonatos). Penicilina G."
  },
  [BacteriaType.L_MONOCYTOGENES]: {
    name: BacteriaType.L_MONOCYTOGENES,
    morphology: "Bacilo Gram (+) corto, no esporulado.",
    type: "Oportunista",
    epidemiology: "Transmisión alimentaria (quesos, embutidos). Afecta: Neonatos, >50 años, Inmunosuprimidos.",
    virulenceFactors: "Listeriolisina O (escape del fagolisosoma), motilidad a 25°C.",
    clinicalManifestations: "Meningitis (LCR con pleocitosis mixta), Sepsis, Gastroenteritis febril.",
    complications: "Aborto, Granulomatosis infantiseptica.",
    classification: "Supurativo / Inflamatorio",
    diagnosis: "Cultivo LCR/Sangre. Gram variable.",
    treatment: "Ampicilina + Gentamicina. Resistente a Cefalosporinas."
  },

  // --- ITU (Mapped to new structure) ---
  [BacteriaType.E_COLI]: {
    name: BacteriaType.E_COLI,
    morphology: "Bacilo Gram (-). Familia Enterobacteriaceae.",
    type: "Oportunista / Uropatógeno",
    epidemiology: "Flora intestinal. Principal causa de ITU comunitaria (80%).",
    virulenceFactors: "Fimbrias P (Pielonefritis), Fimbrias Tipo 1 (Cistitis), Hemolisina.",
    clinicalManifestations: "Cistitis (disuria, polaciúria), Pielonefritis (fiebre, dolor lumbar).",
    complications: "Urosepsis, Absceso renal.",
    classification: "Supurativo",
    diagnosis: "Urocultivo >10^5 UFC. Nitritos Positivos.",
    treatment: "ITU baja: Fosfomicina, Nitrofurantoína. Alta: Ceftriaxona."
  },
  [BacteriaType.K_PNEUMONIAE]: {
    name: BacteriaType.K_PNEUMONIAE,
    morphology: "Bacilo Gram (-) encapsulado. Mucoide.",
    type: "Oportunista",
    epidemiology: "Hospitalario, Diabéticos, Alcohólicos.",
    virulenceFactors: "Cápsula prominente (antifagocítica), Sideróforos.",
    clinicalManifestations: "ITU complicada, Neumonía (esputo jalea grosella).",
    complications: "Resistencia (BLEE, KPC).",
    classification: "Supurativo",
    diagnosis: "Cultivo.",
    treatment: "Según antibiograma. Carbapenémicos si BLEE."
  },
  [BacteriaType.P_MIRABILIS]: {
    name: BacteriaType.P_MIRABILIS,
    morphology: "Bacilo Gram (-). Swarming (ondas) en cultivo.",
    type: "Oportunista",
    epidemiology: "ITU complicada, catéteres crónicos.",
    virulenceFactors: "Ureasa potente (alcaliniza orina), Flagelos.",
    clinicalManifestations: "ITU, Litiasis infecciosa (Estruvita).",
    complications: "Cálculos coraliformes, Obstrucción.",
    classification: "Supurativo",
    diagnosis: "Urocultivo, pH alcalino.",
    treatment: "Ceftriaxona, Ciprofloxacina."
  },
  [BacteriaType.E_FAECALIS]: {
    name: BacteriaType.E_FAECALIS,
    morphology: "Cocos Gram (+) en cadenas. Grupo D.",
    type: "Oportunista",
    epidemiology: "Nosocomial, Catéteres, Post-cirugía.",
    virulenceFactors: "Biofilm, resistencia intrínseca (cefalosporinas).",
    clinicalManifestations: "ITU asociada a catéter, Endocarditis.",
    complications: "VRE (Resistencia a Vancomicina).",
    classification: "Supurativo",
    diagnosis: "Urocultivo. Nitritos Negativos.",
    treatment: "Ampicilina, Vancomicina, Linezolid."
  },
  [BacteriaType.P_AERUGINOSA]: {
    name: BacteriaType.P_AERUGINOSA,
    morphology: "Bacilo Gram (-) no fermentador. Pigmento verde.",
    type: "Oportunista",
    epidemiology: "Hospitalario, fibrosis quística, catéteres.",
    virulenceFactors: "Biofilm, Exotoxina A, Elastasa, Bombas de eflujo.",
    clinicalManifestations: "ITU complicada, Neumonía NAV, Otitis externa maligna.",
    complications: "Multirresistencia.",
    classification: "Supurativo",
    diagnosis: "Cultivo (olor dulce).",
    treatment: "Ceftazidima, Cefepime, Piperacilina-Tazo, Carbapenémicos."
  },
  [BacteriaType.S_SAPROPHYTICUS]: {
    name: BacteriaType.S_SAPROPHYTICUS,
    morphology: "Coco Gram (+) coagulasa negativo.",
    type: "Estricto (en nicho específico)",
    epidemiology: "Mujeres jóvenes sexualmente activas. Verano/Otoño.",
    virulenceFactors: "Adhesinas uroteliales.",
    clinicalManifestations: "Cistitis aguda ('Luna de miel').",
    complications: "Raras.",
    classification: "Supurativo",
    diagnosis: "Urocultivo. Resistente a Novobiocina.",
    treatment: "Nitrofurantoína, TMP-SMX."
  }
};

export const QUIZ_DATA: QuizTopic[] = [
  {
    id: 'ANTIMICROBIALS',
    title: 'Exercícios de Fixação: Antimicrobianos',
    description: '20 Exercícios variados sobre mecanismos de ação e resistência bacteriana.',
    questions: [
      {
        id: 'abx-1',
        type: 'multiple-choice',
        text: '1. Segundo o CLSI, o que significa quando uma bactéria é classificada como "Intermediária (I)"?',
        options: [
          { id: 'a', text: 'O tratamento sempre falhará.' },
          { id: 'b', text: 'Pode ser eficaz em locais onde o fármaco se concentra ou com doses elevadas.' },
          { id: 'c', text: 'A bactéria é totalmente sensível.' },
          { id: 'd', text: 'É um erro de laboratório.' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-2',
        type: 'open-ended',
        text: '2. Diferencie, com suas palavras, um antibiótico Bacteriostático de um Bactericida.',
        correctAnswer: 'Bacteriostáticos inibem o crescimento e replicação bacteriana (exigem sistema imune competente). Bactericidas causam a morte e lise celular da bactéria.'
      },
      {
        id: 'abx-3',
        type: 'multiple-choice',
        text: '3. Qual o mecanismo de ação principal dos Beta-lactâmicos (Penicilinas, Cefalosporinas)?',
        options: [
          { id: 'a', text: 'Inibem a síntese proteica (30S).' },
          { id: 'b', text: 'Inibem a síntese de ácidos nucleicos.' },
          { id: 'c', text: 'Inibem as PBPs e a formação da parede celular (peptidoglicano).' },
          { id: 'd', text: 'Alteram a membrana celular.' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'abx-4',
        type: 'open-ended',
        text: '4. Por que a Vancomicina NÃO é efetiva contra bactérias Gram Negativas (como E. coli)?',
        correctAnswer: 'Porque a molécula da Vancomicina é muito grande e não consegue atravessar os poros da membrana externa das bactérias Gram Negativas para alcançar o alvo na parede.'
      },
      {
        id: 'abx-5',
        type: 'multiple-choice',
        text: '5. Qual cefalosporina de 3ª geração é a droga de escolha para tratamento empírico de Meningite Bacteriana?',
        options: [
          { id: 'a', text: 'Cefalexina' },
          { id: 'b', text: 'Cefazolina' },
          { id: 'c', text: 'Ceftriaxona' },
          { id: 'd', text: 'Cefepime' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'abx-6',
        type: 'open-ended',
        text: '6. Explique o conceito de "Espectro Estendido" (Extended Spectrum) em antibióticos.',
        correctAnswer: 'Refere-se a antibióticos modificados para agir contra uma gama maior de bactérias, incluindo aquelas resistentes aos fármacos originais da classe ou bactérias atípicas/gram-negativas específicas.'
      },
      {
        id: 'abx-7',
        type: 'multiple-choice',
        text: '7. Qual classe de antibióticos tem como principais efeitos adversos a Nefrotoxicidade e Ototoxicidade?',
        options: [
          { id: 'a', text: 'Macrolídeos' },
          { id: 'b', text: 'Aminoglicosídeos' },
          { id: 'c', text: 'Penicilinas' },
          { id: 'd', text: 'Quinolonas' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-8',
        type: 'open-ended',
        text: '8. O que significa a sigla BLEE (ou ESBL) e qual a classe de antibióticos de escolha para tratá-las?',
        correctAnswer: 'Beta-Lactamases de Espectro Estendido. O tratamento de escolha geralmente são os Carbapenêmicos (ex: Meropenem, Ertapenem).'
      },
      {
        id: 'abx-9',
        type: 'multiple-choice',
        text: '9. Qual o mecanismo de ação das Quinolonas (ex: Ciprofloxacina)?',
        options: [
          { id: 'a', text: 'Inibem a síntese da parede celular.' },
          { id: 'b', text: 'Inibem a DNA girase e Topoisomerase IV (síntese de DNA).' },
          { id: 'c', text: 'Inibem a síntese de ácido fólico.' },
          { id: 'd', text: 'Inibem a subunidade 50S do ribossomo.' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-10',
        type: 'open-ended',
        text: '10. Por que se associa Clavulanato (Ácido Clavulânico) à Amoxicilina?',
        correctAnswer: 'O Clavulanato é um inibidor de beta-lactamase. Ele se liga às enzimas produzidas pela bactéria, impedindo que elas degradem a Amoxicilina, restaurando sua eficácia.'
      },
      {
        id: 'abx-11',
        type: 'multiple-choice',
        text: '11. Qual a principal vantagem farmacocinética da Amoxicilina sobre a Ampicilina?',
        options: [
          { id: 'a', text: 'Espectro mais amplo' },
          { id: 'b', text: 'Melhor absorção oral' },
          { id: 'c', text: 'Cobre Pseudomonas' },
          { id: 'd', text: 'Pode ser administrada IV' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-12',
        type: 'open-ended',
        text: '12. Cite duas indicações clínicas clássicas para o uso de Penicilina G (Benzatina ou Cristalina).',
        correctAnswer: 'Sífilis e Faringite Estreptocócica (prevenção de Febre Reumática).'
      },
      {
        id: 'abx-13',
        type: 'multiple-choice',
        text: '13. Qual cefalosporina tem excelente atividade contra Pseudomonas aeruginosa?',
        options: [
          { id: 'a', text: 'Cefazolina (1ª)' },
          { id: 'b', text: 'Cefuroxima (2ª)' },
          { id: 'c', text: 'Cefepime (4ª)' },
          { id: 'd', text: 'Cefalexina (1ª)' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'abx-14',
        type: 'open-ended',
        text: '14. Qual a diferença principal entre Cefamicinas (ex: Cefoxitina) e Cefalosporinas clássicas?',
        correctAnswer: 'As Cefamicinas são mais estáveis contra beta-lactamases e possuem atividade contra anaeróbios (Bacteroides).'
      },
      {
        id: 'abx-15',
        type: 'multiple-choice',
        text: '15. Qual característica define os Carbapenêmicos (ex: Imipenem)?',
        options: [
          { id: 'a', text: 'Espectro reduzido' },
          { id: 'b', text: 'Mais amplo espectro e resistentes a muitas beta-lactamases' },
          { id: 'c', text: 'Uso exclusivo oral' },
          { id: 'd', text: 'Baixa toxicidade renal' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-16',
        type: 'open-ended',
        text: '16. O Ertapenem não cobre qual bactéria gram-negativa importante, diferentemente do Meropenem?',
        correctAnswer: 'Pseudomonas aeruginosa (e Acinetobacter).'
      },
      {
        id: 'abx-17',
        type: 'multiple-choice',
        text: '17. Qual combinação é apropriada para infecções intra-abdominais polimicrobianas (aeróbios + anaeróbios)?',
        options: [
          { id: 'a', text: 'Penicilina G' },
          { id: 'b', text: 'Piperacilina-Tazobactam' },
          { id: 'c', text: 'Vancomicina' },
          { id: 'd', text: 'Azitromicina' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-18',
        type: 'open-ended',
        text: '18. Qual o mecanismo de ação da Daptomicina?',
        correctAnswer: 'Despolariza a membrana celular bacteriana, causando efluxo de potássio e morte celular rápida.'
      },
      {
        id: 'abx-19',
        type: 'multiple-choice',
        text: '19. Para qual tipo de bactéria a Colistina (Polimixina E) é reservada?',
        options: [
          { id: 'a', text: 'Gram positivos (S. aureus)' },
          { id: 'b', text: 'Gram negativos multirresistentes (MDR)' },
          { id: 'c', text: 'Anaeróbios' },
          { id: 'd', text: 'Fungos' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'abx-20',
        type: 'open-ended',
        text: '20. O Aztreonam (Monobactam) é seguro para alérgicos a penicilina. Qual é o seu espectro de ação?',
        correctAnswer: 'Apenas bactérias Gram Negativas aeróbias (incluindo Pseudomonas).'
      }
    ]
  },
  {
    id: 'ITU',
    title: 'Exercícios de Fixação: Infecções Urinárias',
    description: '20 Exercícios variados sobre Cistite, Pielonefrite e Uropatógenos.',
    questions: [
      {
        id: 'itu-1',
        type: 'multiple-choice',
        context: 'Caso Clínico: Mulher, 24 anos, disúria, polaciúria, sem febre.',
        text: '1. Qual o diagnóstico anatômico e clínico mais provável?',
        options: [
          { id: 'a', text: 'Pielonefrite Aguda' },
          { id: 'b', text: 'Cistite Aguda Não Complicada' },
          { id: 'c', text: 'Uretrite Gonocócica' },
          { id: 'd', text: 'Bacteriúria Assintomática' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'itu-2',
        type: 'open-ended',
        context: 'Diagnóstico Laboratorial.',
        text: '2. Por que os Enterococos (Enterococcus faecalis) geralmente apresentam resultado NEGATIVO para Nitritos na fita de urina?',
        correctAnswer: 'Porque os enterococos (bactérias Gram positivas) não possuem a enzima nitrato-redutase necessária para converter nitrato urinário em nitrito.'
      },
      {
        id: 'itu-3',
        type: 'multiple-choice',
        context: 'Tratamento em Gestantes.',
        text: '3. Qual antibiótico é considerado SEGURO para tratar ITU em gestantes?',
        options: [
          { id: 'a', text: 'Ciprofloxacina' },
          { id: 'b', text: 'Doxiciclina' },
          { id: 'c', text: 'Cefalexina' },
          { id: 'd', text: 'Gentamicina' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'itu-4',
        type: 'open-ended',
        context: 'Microbiologia.',
        text: '4. Qual a característica fenotípica clássica do Proteus mirabilis em cultura de ágar e qual sua consequência clínica (tipo de cálculo)?',
        correctAnswer: 'Fenômeno de "Swarming" (crescimento em ondas). Associa-se a cálculos de Estruvita (Coraliformes) devido à alcalinização da urina pela urease.'
      },
      {
        id: 'itu-5',
        type: 'multiple-choice',
        context: 'Definições.',
        text: '5. Qual é o critério quantitativo clássico (Kass) para ITU significativa em jato médio?',
        options: [
          { id: 'a', text: '≥ 100 UFC/ml' },
          { id: 'b', text: '≥ 1.000 UFC/ml' },
          { id: 'c', text: '≥ 10.000 UFC/ml' },
          { id: 'd', text: '≥ 100.000 (10⁵) UFC/ml' }
        ],
        correctAnswer: 'd'
      },
      {
        id: 'itu-6',
        type: 'open-ended',
        context: 'Caso Clínico: Homem, 28 anos, febre alta, dor lombar, Giordano positivo.',
        text: '6. Por que toda ITU em homens jovens é considerada "Complicada"?',
        correctAnswer: 'Devido à anatomia (uretra longa) que protege contra ascensão bacteriana. A infecção sugere anormalidade anatômica, funcional ou instrumentação.'
      },
      {
        id: 'itu-7',
        type: 'multiple-choice',
        context: 'Etiologia.',
        text: '7. Qual é a bactéria responsável por 75-85% das ITUs comunitárias?',
        options: [
          { id: 'a', text: 'Klebsiella pneumoniae' },
          { id: 'b', text: 'Escherichia coli (UPEC)' },
          { id: 'c', text: 'Staphylococcus saprophyticus' },
          { id: 'd', text: 'Pseudomonas aeruginosa' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'itu-8',
        type: 'open-ended',
        context: 'Bacteriúria Assintomática.',
        text: '8. Cite as duas principais situações clínicas onde a Bacteriúria Assintomática DEVE ser tratada.',
        correctAnswer: '1. Gestantes. 2. Pacientes que serão submetidos a procedimentos urológicos invasivos com sangramento de mucosa.'
      },
      {
        id: 'itu-9',
        type: 'multiple-choice',
        context: 'Fatores de Risco.',
        text: '9. Qual destes é um fator de risco clássico para ITU por Staphylococcus saprophyticus?',
        options: [
          { id: 'a', text: 'Uso de cateter vesical' },
          { id: 'b', text: 'Diabetes Mellitus' },
          { id: 'c', text: 'Mulheres jovens sexualmente ativas' },
          { id: 'd', text: 'Hiperplasia Prostática Benigna' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'itu-10',
        type: 'open-ended',
        context: 'Recorrência.',
        text: '10. Diferencie "Recaída" de "Reinfecção" no contexto de ITU Recorrente.',
        correctAnswer: 'Recaída: Infecção pelo MESMO microrganismo em até 2 semanas após o tratamento. Reinfecção: Novo episódio por microrganismo diferente (ou o mesmo após >2 semanas).'
      },
      {
        id: 'itu-11',
        type: 'multiple-choice',
        context: 'Tratamento Cistite.',
        text: '11. Mulher de 25 anos, cistite não complicada. Qual das opções é tratamento de primeira linha?',
        options: [
          { id: 'a', text: 'Fosfomicina 3g dose única' },
          { id: 'b', text: 'Ciprofloxacina 500mg 12/12h' },
          { id: 'c', text: 'Amoxicilina 500mg 8/8h' },
          { id: 'd', text: 'Azitromicina 500mg dose única' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'itu-12',
        type: 'open-ended',
        context: 'Diagnóstico.',
        text: '12. Em um EGO, o que indica a presença de "Cilindros Leucocitários"?',
        correctAnswer: 'Indica que a inflamação é de origem renal (túbulos), sendo um forte indício de Pielonefrite.'
      },
      {
        id: 'itu-13',
        type: 'multiple-choice',
        context: 'Tratamento Pielonefrite.',
        text: '13. Mulher de 35 anos, pielonefritis aguda, bom estado geral. Qual antibiótico oral é adequado?',
        options: [
          { id: 'a', text: 'Nitrofurantoína' },
          { id: 'b', text: 'Fosfomicina' },
          { id: 'c', text: 'Ciprofloxacina (se resistência local <10%)' },
          { id: 'd', text: 'Penicilina V' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'itu-14',
        type: 'open-ended',
        context: 'Contaminação.',
        text: '14. Como você interpretaria um urocultivo com crescimento de 3 microrganismos diferentes?',
        correctAnswer: 'Provável contaminação da amostra (flora mista). Deve-se repetir a coleta com higiene adequada.'
      },
      {
        id: 'itu-15',
        type: 'multiple-choice',
        context: 'Fisiopatologia.',
        text: '15. Qual fator de virulência da E. coli (UPEC) é crucial para a ascensão e adesão na Pielonefrite?',
        options: [
          { id: 'a', text: 'Fímbria Tipo P (Gal-Gal)' },
          { id: 'b', text: 'Cápsula de Polissacarídeo' },
          { id: 'c', text: 'Exotoxina A' },
          { id: 'd', text: 'Coagulase' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'itu-16',
        type: 'open-ended',
        context: 'Cateter.',
        text: '16. Qual a medida mais eficaz para prevenir ITU associada a cateter (sonda vesical)?',
        correctAnswer: 'Retirar o cateter assim que não for mais estritamente necessário (reduzir tempo de uso).'
      },
      {
        id: 'itu-17',
        type: 'multiple-choice',
        context: 'Complicação.',
        text: '17. Diabético com ITU grave, febre persistente e gás no parênquima renal ao TC. Qual o diagnóstico?',
        options: [
          { id: 'a', text: 'Abscesso Perirrenal' },
          { id: 'b', text: 'Pielonefrite Enfisematosa' },
          { id: 'c', text: 'Pielonefrite Xantogranulomatosa' },
          { id: 'd', text: 'Cistite Gangrenosa' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'itu-18',
        type: 'open-ended',
        context: 'Gestante.',
        text: '18. Por que a Nitrofurantoína deve ser evitada no termo da gestação (perto do parto)?',
        correctAnswer: 'Pelo risco de hemólise no recém-nascido (deficiência de G6PD).'
      },
      {
        id: 'itu-19',
        type: 'multiple-choice',
        context: 'Resistência.',
        text: '19. Qual tratamento deve ser evitado para Cistite empírica se a resistência local for > 20%?',
        options: [
          { id: 'a', text: 'Fosfomicina' },
          { id: 'b', text: 'Nitrofurantoína' },
          { id: 'c', text: 'TMP-SMX (Sulfametoxazol-Trimetoprima)' },
          { id: 'd', text: 'Cefuroxima' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'itu-20',
        type: 'open-ended',
        context: 'Pseudomonas.',
        text: '20. Cite dois antibióticos com atividade anti-Pseudomonas que podem ser usados em ITU complicada.',
        correctAnswer: 'Ceftazidima, Cefepime, Piperacilina-Tazobactam, Meropenem, Ciprofloxacina.'
      }
    ]
  },
  {
    id: 'CNS',
    title: 'Exercícios de Fixação: Sistema Nervoso Central',
    description: '20 Exercícios variados sobre Meningites e análise de LCR.',
    questions: [
      {
        id: 'cns-1',
        type: 'multiple-choice',
        context: 'Neonatologia.',
        text: '1. Qual a principal bactéria causadora de meningite/sepse em recém-nascidos (< 1 mês)?',
        options: [
          { id: 'a', text: 'Streptococcus pneumoniae' },
          { id: 'b', text: 'Neisseria meningitidis' },
          { id: 'c', text: 'Streptococcus agalactiae (Grupo B)' },
          { id: 'd', text: 'Haemophilus influenzae b' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'cns-2',
        type: 'open-ended',
        context: 'Análise de LCR.',
        text: '2. Em uma meningite bacteriana típica, como estão os níveis de Glicose e Proteínas no líquor?',
        correctAnswer: 'Glicose baixa (Hipoglicorraquia < 40mg/dL) e Proteínas elevadas (Hiperproteinorraquia > 50-100mg/dL).'
      },
      {
        id: 'cns-3',
        type: 'multiple-choice',
        context: 'Caso Clínico: Jovem, 20 anos, febre, petéquias/púrpura e rigidez de nuca.',
        text: '3. Qual o agente etiológico mais provável?',
        options: [
          { id: 'a', text: 'Listeria monocytogenes' },
          { id: 'b', text: 'Neisseria meningitidis' },
          { id: 'c', text: 'Streptococcus pneumoniae' },
          { id: 'd', text: 'Cryptococcus neoformans' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-4',
        type: 'open-ended',
        context: 'Exame Físico.',
        text: '4. Descreva como se pesquisa o sinal de Brudzinski.',
        correctAnswer: 'Com o paciente em decúbito dorsal, flexiona-se passivamente o pescoço. O sinal é positivo se houver flexão reflexa involuntária dos quadris e joelhos.'
      },
      {
        id: 'cns-5',
        type: 'multiple-choice',
        context: 'Tratamento.',
        text: '5. Qual antibiótico deve ser adicionado ao esquema empírico em pacientes > 50 anos ou imunossuprimidos para cobrir Listeria?',
        options: [
          { id: 'a', text: 'Vancomicina' },
          { id: 'b', text: 'Ampicilina' },
          { id: 'c', text: 'Ceftriaxona' },
          { id: 'd', text: 'Aciclovir' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-6',
        type: 'open-ended',
        context: 'Complicações.',
        text: '6. O que é a Síndrome de Waterhouse-Friderichsen associada à meningococcemia?',
        correctAnswer: 'É uma insuficiência adrenal aguda hemorrágica fulminante causada pela infecção grave por Neisseria meningitidis, levando a choque e CID.'
      },
      {
        id: 'cns-7',
        type: 'multiple-choice',
        context: 'Profilaxia.',
        text: '7. Qual antibiótico é usado para quimioprofilaxia de contatos próximos de Meningite Meningocócica?',
        options: [
          { id: 'a', text: 'Amoxicilina' },
          { id: 'b', text: 'Rifampicina' },
          { id: 'c', text: 'Gentamicina' },
          { id: 'd', text: 'Vancomicina' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-8',
        type: 'open-ended',
        context: 'Terapêutica.',
        text: '8. Por que se administra Dexametasona ANTES ou junto com a primeira dose de antibiótico na meningite bacteriana?',
        correctAnswer: 'Para reduzir a resposta inflamatória intensa causada pela lise bacteriana, diminuindo o risco de edema cerebral e sequelas neurológicas (ex: surdez).'
      },
      {
        id: 'cns-9',
        type: 'multiple-choice',
        context: 'Etiologia Pediátrica.',
        text: '9. Qual bactéria teve sua incidência drasticamente reduzida devido à vacinação pentavalente/hexavalente?',
        options: [
          { id: 'a', text: 'Streptococcus pneumoniae' },
          { id: 'b', text: 'Haemophilus influenzae tipo b' },
          { id: 'c', text: 'E. coli' },
          { id: 'd', text: 'Listeria monocytogenes' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-10',
        type: 'open-ended',
        context: 'Diagnóstico.',
        text: '10. Cite 2 contraindicações absolutas para a realização imediata de punção lombar (que exigem TC antes).',
        correctAnswer: '1. Sinais de hipertensão intracraniana grave (papiledema, anisocoria). 2. Déficit neurológico focal.'
      },
      {
        id: 'cns-11',
        type: 'multiple-choice',
        context: 'Caso Clínico: Criança, 3 anos, LCR turbio, 85% PMN.',
        text: '11. Qual o agente mais provável considerando a idade?',
        options: [
          { id: 'a', text: 'S. agalactiae' },
          { id: 'b', text: 'S. pneumoniae' },
          { id: 'c', text: 'Listeria' },
          { id: 'd', text: 'E. coli' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-12',
        type: 'open-ended',
        context: 'Análise LCR.',
        text: '12. Qual a celularidade normal do LCR em adultos?',
        correctAnswer: '< 5 células/mm³ (predomínio linfocitário).'
      },
      {
        id: 'cns-13',
        type: 'multiple-choice',
        context: 'Patogenia.',
        text: '13. Qual a via de entrada mais frequente das bactérias no SNC?',
        options: [
          { id: 'a', text: 'Direta (trauma)' },
          { id: 'b', text: 'Hematógena' },
          { id: 'c', text: 'Neural (axonal)' },
          { id: 'd', text: 'Linfática' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-14',
        type: 'open-ended',
        context: 'Antibióticos.',
        text: '14. Por que a Ceftriaxona é preferida sobre a Cefazolina (1ª gen) na meningite?',
        correctAnswer: 'Porque as cefalosporinas de 3ª geração (Ceftriaxona) atravessam a barreira hematoencefálica muito melhor que as de 1ª geração.'
      },
      {
        id: 'cns-15',
        type: 'multiple-choice',
        context: 'Listeria.',
        text: '15. Qual a forma característica da Listeria monocytogenes no Gram?',
        options: [
          { id: 'a', text: 'Diplococo Gram Negativo' },
          { id: 'b', text: 'Bacilo Gram Positivo' },
          { id: 'c', text: 'Coco em cadeias' },
          { id: 'd', text: 'Bacilo Gram Negativo' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-16',
        type: 'open-ended',
        context: 'Exame Físico.',
        text: '16. O que é o sinal de Kernig?',
        correctAnswer: 'Resistência ou dor ao tentar estender a perna (joelho) quando o quadril está flexionado a 90 graus.'
      },
      {
        id: 'cns-17',
        type: 'multiple-choice',
        context: 'Epidemiologia.',
        text: '17. Qual patógeno está associado a surtos em quartéis e residências universitárias?',
        options: [
          { id: 'a', text: 'Streptococcus pneumoniae' },
          { id: 'b', text: 'Neisseria meningitidis' },
          { id: 'c', text: 'Haemophilus influenzae' },
          { id: 'd', text: 'Listeria monocytogenes' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-18',
        type: 'open-ended',
        context: 'Meningite Viral.',
        text: '18. Como se diferencia o LCR da Meningite Viral do Bacteriano quanto às células?',
        correctAnswer: 'Viral: Predomínio de Linfócitos (Mononuclear). Bacteriana: Predomínio de Neutrófilos (Polimorfonuclear).'
      },
      {
        id: 'cns-19',
        type: 'multiple-choice',
        context: 'S. pneumoniae.',
        text: '19. Qual fator de risco predispõe fortemente a meningite por Pneumococo?',
        options: [
          { id: 'a', text: 'Deficiência de complemento' },
          { id: 'b', text: 'Asplenia / Esplenectomia' },
          { id: 'c', text: 'Gravidez' },
          { id: 'd', text: 'Consumo de queijo' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'cns-20',
        type: 'open-ended',
        context: 'Neonatos.',
        text: '20. Por que se usa Gentamicina associada à Ampicilina em neonatos?',
        correctAnswer: 'Para sinergismo contra Listeria e cobertura de Gram negativos (como E. coli) que a Ampicilina sozinha não cobriria adequadamente.'
      }
    ]
  },
  {
    id: 'UPPER',
    title: 'Exercícios de Fixação: Infecções Altas',
    description: '20 Exercícios variados sobre Faringite, Otite e Sinusite.',
    questions: [
      {
        id: 'up-1',
        type: 'multiple-choice',
        context: 'Faringite.',
        text: '1. Paciente com dor de garganta, febre, exsudato purulento e SEM tosse. Qual o agente mais provável?',
        options: [
          { id: 'a', text: 'Rinovirus' },
          { id: 'b', text: 'Streptococcus pyogenes (Grupo A)' },
          { id: 'c', text: 'Vírus Epstein-Barr' },
          { id: 'd', text: 'Candida albicans' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-2',
        type: 'open-ended',
        context: 'Complicações.',
        text: '2. Cite duas complicações não supurativas tardias da infecção por Streptococcus pyogenes.',
        correctAnswer: 'Febre Reumática e Glomerulonefrite Pós-Estreptocócica.'
      },
      {
        id: 'up-3',
        type: 'multiple-choice',
        context: 'Otite Média Aguda (OMA).',
        text: '3. Quais são os três principais agentes bacterianos da OMA?',
        options: [
          { id: 'a', text: 'S. aureus, Pseudomonas, E. coli' },
          { id: 'b', text: 'S. pneumoniae, H. influenzae, M. catarrhalis' },
          { id: 'c', text: 'S. pyogenes, Mycoplasma, Legionella' },
          { id: 'd', text: 'Listeria, S. agalactiae, Klebsiella' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-4',
        type: 'open-ended',
        context: 'Sinusite.',
        text: '4. Diferencie clinicamente uma Rinossinusite Viral de uma Bacteriana (Critério de tempo).',
        correctAnswer: 'Viral dura < 10 dias. Bacteriana persiste > 10 dias sem melhora ou apresenta padrão de "dupla piora" (melhora inicial e depois piora).'
      },
      {
        id: 'up-5',
        type: 'multiple-choice',
        context: 'Tratamento.',
        text: '5. Qual o tratamento de primeira linha para Faringite Estreptocócica?',
        options: [
          { id: 'a', text: 'Azitromicina' },
          { id: 'b', text: 'Penicilina V (ou Benzatina) / Amoxicilina' },
          { id: 'c', text: 'Ciprofloxacina' },
          { id: 'd', text: 'Gentamicina' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-6',
        type: 'open-ended',
        context: 'Epiglotite.',
        text: '6. Qual é o sinal radiológico clássico da Epiglotite aguda?',
        correctAnswer: 'Sinal do Polegar (edema da epiglote) na radiografia lateral de pescoço.'
      },
      {
        id: 'up-7',
        type: 'multiple-choice',
        context: 'Etiologia.',
        text: '7. Qual bactéria é causa comum de Otite Externa ("de nadador")?',
        options: [
          { id: 'a', text: 'Streptococcus pneumoniae' },
          { id: 'b', text: 'Pseudomonas aeruginosa' },
          { id: 'c', text: 'Haemophilus influenzae' },
          { id: 'd', text: 'Moraxella catarrhalis' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-8',
        type: 'open-ended',
        context: 'Critérios Clínicos.',
        text: '8. Para que servem os Critérios de Centor (ou McIsaac)?',
        correctAnswer: 'Para estimar a probabilidade de Faringite Estreptocócica (Grupo A) e guiar a necessidade de teste rápido/cultura ou antibiótico.'
      },
      {
        id: 'up-9',
        type: 'multiple-choice',
        context: 'Vacinação.',
        text: '9. Qual vacina reduziu drasticamente a incidência de Epiglotite em crianças?',
        options: [
          { id: 'a', text: 'BCG' },
          { id: 'b', text: 'Vacina contra Hib (Haemophilus influenzae b)' },
          { id: 'c', text: 'Tríplice Viral' },
          { id: 'd', text: 'Hepatite B' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-10',
        type: 'open-ended',
        context: 'Resistência.',
        text: '10. Se uma criança com OMA falha ao tratamento com Amoxicilina pura, qual a próxima opção e por quê?',
        correctAnswer: 'Amoxicilina com Clavulanato. Para cobrir bactérias produtoras de beta-lactamase (como H. influenzae e M. catarrhalis).'
      },
      {
        id: 'up-11',
        type: 'multiple-choice',
        context: 'Faringite.',
        text: '11. Qual a etiologia mais comum das faringites agudas em adultos?',
        options: [
          { id: 'a', text: 'Bacteriana (S. pyogenes)' },
          { id: 'b', text: 'Viral (Rinovirus, Adenovirus)' },
          { id: 'c', text: 'Fúngica' },
          { id: 'd', text: 'Bacteriana (S. pneumoniae)' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-12',
        type: 'open-ended',
        context: 'S. pyogenes.',
        text: '12. Qual é a função da Proteína M no Streptococcus pyogenes?',
        correctAnswer: 'Fator de virulência antifagocítico que impede a opsonização e fagocitose da bactéria.'
      },
      {
        id: 'up-13',
        type: 'multiple-choice',
        context: 'Sinusite.',
        text: '13. Qual o seio paranasal mais frequentemente afetado na sinusite aguda em adultos?',
        options: [
          { id: 'a', text: 'Frontal' },
          { id: 'b', text: 'Etmoidal' },
          { id: 'c', text: 'Maxilar' },
          { id: 'd', text: 'Esfenoidal' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'up-14',
        type: 'open-ended',
        context: 'Moraxella.',
        text: '14. Por que a Moraxella catarrhalis é naturalmente resistente à Penicilina?',
        correctAnswer: 'Porque a maioria das cepas produz Beta-lactamases.'
      },
      {
        id: 'up-15',
        type: 'multiple-choice',
        context: 'Tratamento OMA.',
        text: '15. Quando está indicado observar ("Watch and Wait") sem antibiótico na Otite Média?',
        options: [
          { id: 'a', text: 'Bebês < 6 meses' },
          { id: 'b', text: 'Crianças > 2 anos com sintomas leves e unilaterais' },
          { id: 'c', text: 'Crianças com febre alta e otorreia' },
          { id: 'd', text: 'Sempre se trata com antibiótico' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-16',
        type: 'open-ended',
        context: 'Diferencial.',
        text: '16. O que é a Angina de Plaut-Vincent?',
        correctAnswer: 'Infecção ulcerativa necrosante das amígdalas (fusoespirilar), geralmente unilateral, com hálito fétido.'
      },
      {
        id: 'up-17',
        type: 'multiple-choice',
        context: 'Complicação.',
        text: '17. O abscesso periamigdaliano é uma complicação de qual infecção?',
        options: [
          { id: 'a', text: 'Otite Média' },
          { id: 'b', text: 'Faringoamigdalite Estreptocócica' },
          { id: 'c', text: 'Epiglotite' },
          { id: 'd', text: 'Laringite' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'up-18',
        type: 'open-ended',
        context: 'Diagnóstico.',
        text: '18. Qual a vantagem do Teste Rápido de Antígeno para Estreptococo (TRDA)?',
        correctAnswer: 'Resultado imediato (minutos), permitindo início precoce de antibiótico ou evitando uso desnecessário.'
      },
      {
        id: 'up-19',
        type: 'multiple-choice',
        context: 'Crupe.',
        text: '19. Qual o agente etiológico clássico da Laringotraqueobronquite (Crupe)?',
        options: [
          { id: 'a', text: 'Vírus Parainfluenza' },
          { id: 'b', text: 'S. aureus' },
          { id: 'c', text: 'H. influenzae' },
          { id: 'd', text: 'S. pyogenes' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'up-20',
        type: 'open-ended',
        context: 'H. influenzae.',
        text: '20. Quais fatores de crescimento (nutrientes) o Haemophilus influenzae exige para crescer em cultura?',
        correctAnswer: 'Fator X (Hemina) e Fator V (NAD).'
      }
    ]
  },
  {
    id: 'LOWER',
    title: 'Exercícios de Fixação: Infecções Baixas',
    description: '20 Exercícios variados sobre Pneumonias (NAC) e Bronquiolite.',
    questions: [
      {
        id: 'low-1',
        type: 'multiple-choice',
        context: 'Etiologia NAC.',
        text: '1. Qual o agente etiológico bacteriano mais comum da Pneumonia Adquirida na Comunidade (NAC) em adultos?',
        options: [
          { id: 'a', text: 'Staphylococcus aureus' },
          { id: 'b', text: 'Streptococcus pneumoniae (Pneumococo)' },
          { id: 'c', text: 'Mycoplasma pneumoniae' },
          { id: 'd', text: 'Klebsiella pneumoniae' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-2',
        type: 'open-ended',
        context: 'Apresentação Clínica.',
        text: '2. Diferencie o quadro clínico de Pneumonia Típica vs Atípica.',
        correctAnswer: 'Típica: Início súbito, febre alta, tosse produtiva, dor pleurítica. Atípica: Início insidioso, febre baixa/moderada, tosse seca, sintomas extrapulmonares.'
      },
      {
        id: 'low-3',
        type: 'multiple-choice',
        context: 'Bronquiolite.',
        text: '3. Qual o principal agente viral causador da Bronquiolite em lactantes?',
        options: [
          { id: 'a', text: 'Vírus Influenza' },
          { id: 'b', text: 'Vírus Respiratório Sincicial (VRS)' },
          { id: 'c', text: 'Adenovírus' },
          { id: 'd', text: 'Rinovírus' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-4',
        type: 'open-ended',
        context: 'Mycoplasma.',
        text: '4. Por que o Mycoplasma pneumoniae não é visível na coloração de Gram e é resistente a Beta-lactâmicos?',
        correctAnswer: 'Porque ele não possui parede celular (alvo do Gram e dos beta-lactâmicos).'
      },
      {
        id: 'low-5',
        type: 'multiple-choice',
        context: 'Tratamento NAC.',
        text: '5. Qual o tratamento ambulatorial de primeira escolha para NAC em adulto saudável?',
        options: [
          { id: 'a', text: 'Ciprofloxacina' },
          { id: 'b', text: 'Amoxicilina (dose alta) ou Macrolídeo (Azitromicina)' },
          { id: 'c', text: 'Vancomicina' },
          { id: 'd', text: 'Gentamicina' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-6',
        type: 'open-ended',
        context: 'Legionella.',
        text: '6. Cite dois fatores de risco e um achado laboratorial característico da pneumonia por Legionella pneumophila.',
        correctAnswer: 'Fatores: Ar condicionado/água contaminada, tabagismo, idade avançada. Laboratório: Hiponatremia (Sódio baixo).'
      },
      {
        id: 'low-7',
        type: 'multiple-choice',
        context: 'Escores de Gravidade.',
        text: '7. O que avalia o escore CURB-65?',
        options: [
          { id: 'a', text: 'Risco de meningite' },
          { id: 'b', text: 'Necessidade de hospitalização/mortalidade em NAC' },
          { id: 'c', text: 'Probabilidade de infecção viral' },
          { id: 'd', text: 'Resistência antibiótica' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-8',
        type: 'open-ended',
        context: 'Diagnóstico.',
        text: '8. O que indica uma Procalcitonina (PCT) elevada (> 0.5 ng/mL) em um paciente com infecção respiratória?',
        correctAnswer: 'Indica alta probabilidade de infecção bacteriana (vs viral), sugerindo necessidade de antibióticos.'
      },
      {
        id: 'low-9',
        type: 'multiple-choice',
        context: 'Complicações.',
        text: '9. A "Pneumonia Necrotizante" e formação de pneumatoceles são características clássicas de qual patógeno?',
        options: [
          { id: 'a', text: 'S. pneumoniae' },
          { id: 'b', text: 'Staphylococcus aureus' },
          { id: 'c', text: 'Chlamydia pneumoniae' },
          { id: 'd', text: 'Vírus Influenza' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-10',
        type: 'open-ended',
        context: 'Prevenção.',
        text: '10. Quais são as duas vacinas disponíveis para prevenir infecções por Pneumococo em adultos/idosos?',
        correctAnswer: 'VPC13 (Conjugada 13-valente) e VPP23 (Polissacarídica 23-valente).'
      },
      {
        id: 'low-11',
        type: 'multiple-choice',
        context: 'Aspirativa.',
        text: '11. Qual o principal mecanismo de infecção na pneumonia aspirativa?',
        options: [
          { id: 'a', text: 'Inalação de aerossóis' },
          { id: 'b', text: 'Microaspiração de conteúdo orofaríngeo' },
          { id: 'c', text: 'Disseminação hematogênica' },
          { id: 'd', text: 'Contiguidade' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-12',
        type: 'open-ended',
        context: 'Klebsiella.',
        text: '12. Qual a característica clínica típica do escarro na pneumonia por Klebsiella pneumoniae ("Friedlander")?',
        correctAnswer: 'Escarro em "geleia de groselha" (sanguinolento, mucoide e viscoso).'
      },
      {
        id: 'low-13',
        type: 'multiple-choice',
        context: 'Tratamento Atípicos.',
        text: '13. Qual antibiótico cobre germes atípicos (Mycoplasma/Chlamydia)?',
        options: [
          { id: 'a', text: 'Amoxicilina' },
          { id: 'b', text: 'Ceftriaxona' },
          { id: 'c', text: 'Azitromicina' },
          { id: 'd', text: 'Vancomicina' }
        ],
        correctAnswer: 'c'
      },
      {
        id: 'low-14',
        type: 'open-ended',
        context: 'Chlamydia.',
        text: '14. Qual a característica bifásica da infecção por Chlamydophila pneumoniae?',
        correctAnswer: 'Inicia com faringite/laringite (sintomas altos) e evolui para pneumonia/bronquite após algumas semanas.'
      },
      {
        id: 'low-15',
        type: 'multiple-choice',
        context: 'Antígeno Urinário.',
        text: '15. O teste de antígeno urinário é útil para detectar rapidamente quais bactérias da NAC?',
        options: [
          { id: 'a', text: 'S. aureus e E. coli' },
          { id: 'b', text: 'Pneumococo e Legionella (serogrupo 1)' },
          { id: 'c', text: 'Mycoplasma e Chlamydia' },
          { id: 'd', text: 'H. influenzae e Moraxella' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-16',
        type: 'open-ended',
        context: 'Exame Físico.',
        text: '16. O que significa "sopro tubário" na ausculta pulmonar?',
        correctAnswer: 'Som respiratório de alta frequência e rude, indicativo de consolidação pulmonar (substituição do ar alveolar por líquido/exsudato).'
      },
      {
        id: 'low-17',
        type: 'multiple-choice',
        context: 'Hospitalar.',
        text: '17. Qual critério do CURB-65 vale 1 ponto?',
        options: [
          { id: 'a', text: 'Frequência Respiratória ≥ 30 irpm' },
          { id: 'b', text: 'Temperatura > 39°C' },
          { id: 'c', text: 'Saturação < 90%' },
          { id: 'd', text: 'Glicemia > 200' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'low-18',
        type: 'open-ended',
        context: 'História Clínica.',
        text: '18. Paciente alcoólatra com pneumonia grave e escarro fétido. O que suspeitar?',
        correctAnswer: 'Pneumonia aspirativa por anaeróbios ou Klebsiella.'
      },
      {
        id: 'low-19',
        type: 'multiple-choice',
        context: 'Tratamento Hospitalar.',
        text: '19. Qual o esquema antibiótico padrão para NAC em paciente internado em enfermaria?',
        options: [
          { id: 'a', text: 'Ceftriaxona isolada' },
          { id: 'b', text: 'Beta-lactâmico (Ceftriaxona) + Macrolídeo (Azitromicina)' },
          { id: 'c', text: 'Vancomicina + Meropenem' },
          { id: 'd', text: 'Amoxicilina VO' }
        ],
        correctAnswer: 'b'
      },
      {
        id: 'low-20',
        type: 'open-ended',
        context: 'Complicação.',
        text: '20. O que diferencia um Derrame Parapneumônico simples de um Empiema?',
        correctAnswer: 'Empiema é a presença de pus no espaço pleural (ou pH < 7.2, glicose baixa, bactérias no líquido), exigindo drenagem, enquanto o derrame simples pode resolver só com antibiótico.'
      }
    ]
  }
];

export const SYSTEM_INSTRUCTION = `
Atue como um professor especialista em Doenças Infecciosas e Microbiologia.
Sua tarefa é gerar casos clínicos detalhados para estudantes de medicina.

O usuário selecionará um "Contexto Clínico" (Categoria). Você deve ajustar o caso estritamente ao contexto:
1. ALTAS (Upper): Faringite, Otitis, Sinusitis.
2. BAIXAS (Lower): Pneumonia, Bronquite.
3. SNC (Central Nervous System): Meningite, Encefalite.
4. ITU (Urinary Tract): Cistite, Pielonefrite, Prostatite.

Os casos devem ser em Português.
Formato JSON estrito.
`;
