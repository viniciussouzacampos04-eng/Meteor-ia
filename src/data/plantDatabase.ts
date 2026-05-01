import { Plant } from '../types';

export const plantDatabase: Plant[] = [
  {
    id: 'p1',
    name: 'Espada-de-São-Jorge',
    scientificName: 'Dracaena trifasciata',
    family: 'Asparagaceae',
    category: 'indoor',
    description: 'Planta resistente e de fácil manutenção, conhecida por purificar o ar. Possui folhas longas, rígidas e verticais com faixas verde-escuras e claras.',
    image: '🗡️',
    care: {
      light: 'medium',
      waterFrequency: 14,
      humidity: 'low',
      temperature: { min: 15, max: 35 },
      soil: 'Solo arenoso bem drenado',
      fertilizeFrequency: 60,
      pruningFrequency: 180,
      tips: [
        'Evite regar em excesso - a planta prefere solo seco',
        'Tolera pouca luz mas cresce melhor com luz indireta',
        'Limpe as folhas com pano úmido mensalmente'
      ]
    },
    toxicity: {
      toxic: true,
      toxicToHumans: true,
      toxicToPets: true,
      details: 'Pode causar náusea, vômito e diarreia se ingerida. Mantenha fora do alcance de crianças e animais.',
      severity: 'mild'
    },
    origin: 'África Ocidental',
    commonDiseases: ['Podridão radicular', 'Cochonilha'],
    tags: ['purificadora', 'resistente', 'interior', 'baixa manutenção']
  },
  {
    id: 'p2',
    name: 'Jiboia',
    scientificName: 'Epipremnum aureum',
    family: 'Araceae',
    category: 'indoor',
    description: 'Planta trepadeira de crescimento rápido, com folhas em formato de coração. Excelente para purificar o ar e muito decorativa em vasos suspensos.',
    image: '🌿',
    care: {
      light: 'medium',
      waterFrequency: 7,
      humidity: 'medium',
      temperature: { min: 15, max: 30 },
      soil: 'Solo rico em matéria orgânica e bem drenado',
      fertilizeFrequency: 30,
      pruningFrequency: 90,
      tips: [
        'Pode as pontas para estimular crescimento lateral',
        'Propague facilmente cortando ramos com nós',
        'Borrife água nas folhas em dias secos'
      ]
    },
    toxicity: {
      toxic: true,
      toxicToHumans: true,
      toxicToPets: true,
      details: 'Contém cristais de oxalato de cálcio. Pode causar irritação na boca e sistema digestivo.',
      severity: 'moderate'
    },
    origin: 'Sudeste Asiático',
    commonDiseases: ['Mancha foliar', 'Ácaros'],
    tags: ['trepadeira', 'purificadora', 'interior', 'pendente']
  },
  {
    id: 'p3',
    name: 'Suculenta Echeveria',
    scientificName: 'Echeveria elegans',
    family: 'Crassulaceae',
    category: 'succulent',
    description: 'Suculenta em roseta com folhas carnudas de coloração azul-esverdeada. Compacta e muito decorativa, ideal para arranjos.',
    image: '🌵',
    care: {
      light: 'bright',
      waterFrequency: 10,
      humidity: 'low',
      temperature: { min: 10, max: 35 },
      soil: 'Substrato para suculentas com boa drenagem',
      fertilizeFrequency: 90,
      pruningFrequency: 365,
      tips: [
        'Regue apenas quando o solo estiver completamente seco',
        'Evite molhar as folhas diretamente',
        'Precisa de pelo menos 4 horas de luz direta por dia'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Não tóxica. Segura para casas com crianças e animais.',
      severity: 'none'
    },
    origin: 'México',
    commonDiseases: ['Cochonilha', 'Podridão radicular', 'Queimadura solar'],
    tags: ['suculenta', 'decorativa', 'compacta', 'fácil']
  },
  {
    id: 'p4',
    name: 'Manjericão',
    scientificName: 'Ocimum basilicum',
    family: 'Lamiaceae',
    category: 'herb',
    description: 'Erva aromática versátil usada na culinária. Folhas verdes perfumadas com sabor levemente apimentado e doce.',
    image: '🌱',
    care: {
      light: 'direct',
      waterFrequency: 2,
      humidity: 'medium',
      temperature: { min: 18, max: 30 },
      soil: 'Solo fértil rico em matéria orgânica',
      fertilizeFrequency: 21,
      pruningFrequency: 14,
      tips: [
        'Colha as folhas de cima para baixo',
        'Remova flores para prolongar a produção de folhas',
        'Plante próximo a tomates para proteção natural contra pragas'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Comestível e seguro. Amplamente utilizado na culinária.',
      severity: 'none'
    },
    origin: 'Ásia Tropical',
    commonDiseases: ['Míldio', 'Fusariose', 'Pulgões'],
    tags: ['erva', 'culinária', 'aromática', 'comestível']
  },
  {
    id: 'p5',
    name: 'Orquídea Phalaenopsis',
    scientificName: 'Phalaenopsis spp.',
    family: 'Orchidaceae',
    category: 'flower',
    description: 'A orquídea mais popular do mundo, com flores elegantes e duradouras. Disponível em diversas cores e padrões.',
    image: '🌸',
    care: {
      light: 'medium',
      waterFrequency: 7,
      humidity: 'high',
      temperature: { min: 18, max: 28 },
      soil: 'Substrato de casca de pinus ou musgo sphagnum',
      fertilizeFrequency: 14,
      pruningFrequency: 365,
      tips: [
        'Regue por imersão a cada 7-10 dias',
        'Use fertilizante específico para orquídeas',
        'Após a floração, corte a haste acima do 3º nó'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Não tóxica. Segura para ambientes com crianças e animais.',
      severity: 'none'
    },
    origin: 'Sudeste Asiático',
    commonDiseases: ['Podridão negra', 'Cochonilha', 'Ácaros'],
    tags: ['flor', 'elegante', 'interior', 'decorativa']
  },
  {
    id: 'p6',
    name: 'Samambaia',
    scientificName: 'Nephrolepis exaltata',
    family: 'Nephrolepidaceae',
    category: 'indoor',
    description: 'Planta tropical com folhas arqueadas e delicadas. Excelente para vasos suspensos e ambientes úmidos.',
    image: '🌿',
    care: {
      light: 'medium',
      waterFrequency: 3,
      humidity: 'high',
      temperature: { min: 15, max: 28 },
      soil: 'Solo rico em húmus, levemente ácido',
      fertilizeFrequency: 30,
      pruningFrequency: 60,
      tips: [
        'Borrife água nas folhas diariamente',
        'Mantenha longe de correntes de ar frio',
        'Ideal para banheiros pela umidade natural'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Não tóxica. Uma das plantas mais seguras para o lar.',
      severity: 'none'
    },
    origin: 'Américas Tropicais',
    commonDiseases: ['Cochonilha', 'Ácaros', 'Manchas foliares'],
    tags: ['tropical', 'pendente', 'umidade', 'purificadora']
  },
  {
    id: 'p7',
    name: 'Rosa',
    scientificName: 'Rosa spp.',
    family: 'Rosaceae',
    category: 'flower',
    description: 'Flor clássica e elegante, símbolo do amor e da beleza. Disponível em centenas de variedades com diferentes cores e fragrâncias.',
    image: '🌹',
    care: {
      light: 'direct',
      waterFrequency: 3,
      humidity: 'medium',
      temperature: { min: 10, max: 30 },
      soil: 'Solo argiloso, fértil e bem drenado',
      fertilizeFrequency: 30,
      pruningFrequency: 90,
      tips: [
        'Pode no final do inverno para estimular floração',
        'Regue na base, evitando molhar as folhas',
        'Aplique fungicida preventivo na primavera'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Não tóxica, porém os espinhos podem causar ferimentos.',
      severity: 'none'
    },
    origin: 'Ásia',
    commonDiseases: ['Oídio', 'Ferrugem', 'Pulgões', 'Mancha negra'],
    tags: ['flor', 'jardim', 'fragante', 'clássica']
  },
  {
    id: 'p8',
    name: 'Champignon',
    scientificName: 'Agaricus bisporus',
    family: 'Agaricaceae',
    category: 'mushroom',
    description: 'Cogumelo comestível mais cultivado no mundo. Sabor suave e versátil na culinária.',
    image: '🍄',
    care: {
      light: 'low',
      waterFrequency: 1,
      humidity: 'high',
      temperature: { min: 12, max: 24 },
      soil: 'Composto orgânico esterilizado',
      fertilizeFrequency: 0,
      pruningFrequency: 0,
      tips: [
        'Mantenha em ambiente escuro e fresco',
        'Umidade do ar deve ser 85-95%',
        'Colha quando o chapéu começar a se abrir'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Comestível e nutritivo. Rico em vitaminas do complexo B.',
      severity: 'none'
    },
    origin: 'Europa',
    commonDiseases: ['Mofo verde', 'Contaminação bacteriana'],
    tags: ['cogumelo', 'comestível', 'culinária']
  },
  {
    id: 'p9',
    name: 'Amanita (Fly Agaric)',
    scientificName: 'Amanita muscaria',
    family: 'Amanitaceae',
    category: 'mushroom',
    description: 'Cogumelo icônico com chapéu vermelho e pontos brancos. Altamente tóxico e psicoativo - NUNCA consumir.',
    image: '🍄',
    care: {
      light: 'low',
      waterFrequency: 0,
      humidity: 'high',
      temperature: { min: 5, max: 20 },
      soil: 'Cresce naturalmente em florestas de bétulas e pinheiros',
      fertilizeFrequency: 0,
      pruningFrequency: 0,
      tips: [
        'Cogumelo silvestre - não cultivar em casa',
        'Identificação apenas para fins educativos',
        'NUNCA consumir ou manipular sem proteção'
      ]
    },
    toxicity: {
      toxic: true,
      toxicToHumans: true,
      toxicToPets: true,
      details: 'EXTREMAMENTE TÓXICO. Contém muscimol e ácido ibotênico. Pode causar intoxicação grave, alucinações, convulsões e morte. Procure ajuda médica imediata em caso de ingestão.',
      severity: 'severe'
    },
    origin: 'Hemisfério Norte',
    commonDiseases: [],
    tags: ['cogumelo', 'tóxico', 'perigo', 'silvestre']
  },
  {
    id: 'p10',
    name: 'Lavanda',
    scientificName: 'Lavandula angustifolia',
    family: 'Lamiaceae',
    category: 'flower',
    description: 'Planta aromática com flores roxas muito perfumadas. Usada em aromaterapia, culinária e como repelente natural.',
    image: '💜',
    care: {
      light: 'direct',
      waterFrequency: 7,
      humidity: 'low',
      temperature: { min: 5, max: 30 },
      soil: 'Solo arenoso, alcalino e bem drenado',
      fertilizeFrequency: 90,
      pruningFrequency: 180,
      tips: [
        'Precisa de sol pleno (6+ horas por dia)',
        'Não tolera solo encharcado',
        'Pode após a floração para manter a forma'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: true,
      details: 'Segura para humanos. Pode causar náusea em gatos e cães se ingerida em grande quantidade.',
      severity: 'mild'
    },
    origin: 'Mediterrâneo',
    commonDiseases: ['Podridão radicular', 'Septoriose'],
    tags: ['aromática', 'flor', 'jardim', 'repelente']
  },
  {
    id: 'p11',
    name: 'Costela-de-Adão',
    scientificName: 'Monstera deliciosa',
    family: 'Araceae',
    category: 'indoor',
    description: 'Planta tropical com folhas grandes e fenestradas. Muito popular na decoração de interiores pelo visual exótico.',
    image: '🪴',
    care: {
      light: 'medium',
      waterFrequency: 7,
      humidity: 'high',
      temperature: { min: 18, max: 30 },
      soil: 'Solo rico em matéria orgânica com boa drenagem',
      fertilizeFrequency: 30,
      pruningFrequency: 180,
      tips: [
        'Forneça suporte vertical para crescimento',
        'Limpe as folhas com pano úmido regularmente',
        'As fenestrações aparecem em folhas maduras com boa luz'
      ]
    },
    toxicity: {
      toxic: true,
      toxicToHumans: true,
      toxicToPets: true,
      details: 'Contém cristais de oxalato de cálcio. Pode causar irritação oral, salivação excessiva e dificuldade para engolir.',
      severity: 'moderate'
    },
    origin: 'América Central',
    commonDiseases: ['Ácaros', 'Cochonilha', 'Manchas foliares'],
    tags: ['tropical', 'decorativa', 'interior', 'grande']
  },
  {
    id: 'p12',
    name: 'Aloe Vera',
    scientificName: 'Aloe barbadensis miller',
    family: 'Asphodelaceae',
    category: 'succulent',
    description: 'Suculenta medicinal com gel cicatrizante nas folhas. Fácil de cultivar e com múltiplos usos medicinais e cosméticos.',
    image: '🌿',
    care: {
      light: 'bright',
      waterFrequency: 14,
      humidity: 'low',
      temperature: { min: 10, max: 35 },
      soil: 'Solo arenoso com excelente drenagem',
      fertilizeFrequency: 90,
      pruningFrequency: 180,
      tips: [
        'Regue profundamente mas com pouca frequência',
        'Colha as folhas externas mais maduras',
        'O gel pode ser aplicado direto em queimaduras leves'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: true,
      details: 'O gel é seguro para uso humano externo. Pode causar problemas gastrointestinais em cães e gatos se ingerido.',
      severity: 'mild'
    },
    origin: 'Península Arábica',
    commonDiseases: ['Podridão radicular', 'Ferrugem', 'Cochonilha'],
    tags: ['suculenta', 'medicinal', 'fácil', 'resistente']
  },
  {
    id: 'p13',
    name: 'Girassol',
    scientificName: 'Helianthus annuus',
    family: 'Asteraceae',
    category: 'flower',
    description: 'Flor alegre que segue o sol. Produz sementes nutritivas e é excelente para polinizadores.',
    image: '🌻',
    care: {
      light: 'direct',
      waterFrequency: 3,
      humidity: 'medium',
      temperature: { min: 15, max: 35 },
      soil: 'Solo fértil e bem drenado',
      fertilizeFrequency: 21,
      pruningFrequency: 0,
      tips: [
        'Plante em local com sol pleno (8+ horas)',
        'Forneça suporte para variedades altas',
        'As sementes podem ser colhidas quando a flor secar'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Completamente seguro. As sementes são comestíveis e nutritivas.',
      severity: 'none'
    },
    origin: 'América do Norte',
    commonDiseases: ['Oídio', 'Ferrugem', 'Podridão da haste'],
    tags: ['flor', 'jardim', 'comestível', 'anual']
  },
  {
    id: 'p14',
    name: 'Tomate',
    scientificName: 'Solanum lycopersicum',
    family: 'Solanaceae',
    category: 'vegetable',
    description: 'Fruto versátil e nutritivo, essencial na culinária brasileira. Fácil de cultivar em vasos ou canteiros.',
    image: '🍅',
    care: {
      light: 'direct',
      waterFrequency: 2,
      humidity: 'medium',
      temperature: { min: 18, max: 32 },
      soil: 'Solo fértil, rico em matéria orgânica e bem drenado',
      fertilizeFrequency: 14,
      pruningFrequency: 14,
      tips: [
        'Retire os brotos laterais para melhor produção',
        'Use tutor para suporte do caule',
        'Regue na base, evitando molhar as folhas'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: true,
      details: 'Frutos maduros são seguros. Folhas e caules são tóxicos para cães e gatos (solanina).',
      severity: 'mild'
    },
    origin: 'América do Sul',
    commonDiseases: ['Requeima', 'Murcha de fusário', 'Mosca-branca'],
    tags: ['hortaliça', 'comestível', 'jardim', 'vaso']
  },
  {
    id: 'p15',
    name: 'Lírio-da-paz',
    scientificName: 'Spathiphyllum wallisii',
    family: 'Araceae',
    category: 'indoor',
    description: 'Planta elegante com flores brancas em formato de espata. Excelente purificadora de ar, ideal para ambientes internos.',
    image: '🤍',
    care: {
      light: 'low',
      waterFrequency: 5,
      humidity: 'high',
      temperature: { min: 18, max: 28 },
      soil: 'Solo rico em matéria orgânica, úmido mas drenado',
      fertilizeFrequency: 30,
      pruningFrequency: 90,
      tips: [
        'Tolera pouca luz mas floresce melhor com luz indireta',
        'As folhas murcham quando precisa de água (indicador natural)',
        'Limpe as folhas para melhor absorção de luz'
      ]
    },
    toxicity: {
      toxic: true,
      toxicToHumans: true,
      toxicToPets: true,
      details: 'Contém oxalato de cálcio. Pode causar irritação na boca, língua e garganta. Perigoso para gatos.',
      severity: 'moderate'
    },
    origin: 'Colômbia e Venezuela',
    commonDiseases: ['Podridão radicular', 'Cochonilha', 'Manchas foliares'],
    tags: ['purificadora', 'interior', 'elegante', 'sombra']
  },
  {
    id: 'p16',
    name: 'Hortelã',
    scientificName: 'Mentha spicata',
    family: 'Lamiaceae',
    category: 'herb',
    description: 'Erva aromática refrescante de crescimento vigoroso. Usada em chás, sucos, sobremesas e pratos salgados.',
    image: '🌿',
    care: {
      light: 'medium',
      waterFrequency: 2,
      humidity: 'medium',
      temperature: { min: 10, max: 30 },
      soil: 'Solo fértil e úmido',
      fertilizeFrequency: 30,
      pruningFrequency: 14,
      tips: [
        'Plante em vaso separado - se espalha rapidamente',
        'Colha regularmente para estimular crescimento',
        'Pode ser cultivada em água (hidroponia)'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Segura e comestível. Excelente para chás e uso culinário.',
      severity: 'none'
    },
    origin: 'Europa e Ásia',
    commonDiseases: ['Ferrugem', 'Oídio', 'Pulgões'],
    tags: ['erva', 'aromática', 'culinária', 'chá']
  },
  {
    id: 'p17',
    name: 'Cacto-bola',
    scientificName: 'Echinocactus grusonii',
    family: 'Cactaceae',
    category: 'succulent',
    description: 'Cacto esférico com espinhos dourados. De crescimento lento, pode viver por décadas e atingir grande tamanho.',
    image: '🌵',
    care: {
      light: 'direct',
      waterFrequency: 21,
      humidity: 'low',
      temperature: { min: 5, max: 40 },
      soil: 'Solo arenoso com excelente drenagem',
      fertilizeFrequency: 120,
      pruningFrequency: 0,
      tips: [
        'Suspenda a rega no inverno',
        'Gire o vaso periodicamente para crescimento uniforme',
        'Use luvas ao manusear - os espinhos são afiados'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Não tóxico, mas os espinhos podem causar ferimentos físicos.',
      severity: 'none'
    },
    origin: 'México',
    commonDiseases: ['Podridão radicular', 'Cochonilha de raiz'],
    tags: ['cacto', 'suculenta', 'resistente', 'decorativo']
  },
  {
    id: 'p18',
    name: 'Comigo-ninguém-pode',
    scientificName: 'Dieffenbachia seguine',
    family: 'Araceae',
    category: 'indoor',
    description: 'Planta ornamental com folhas grandes e variegadas. Nome popular refere-se à sua alta toxicidade.',
    image: '🌿',
    care: {
      light: 'medium',
      waterFrequency: 5,
      humidity: 'high',
      temperature: { min: 18, max: 30 },
      soil: 'Solo rico em matéria orgânica com boa drenagem',
      fertilizeFrequency: 30,
      pruningFrequency: 120,
      tips: [
        'Use luvas ao podar ou transplantar',
        'Lave as mãos após manusear',
        'Mantenha LONGE de crianças e animais'
      ]
    },
    toxicity: {
      toxic: true,
      toxicToHumans: true,
      toxicToPets: true,
      details: 'ALTAMENTE TÓXICA. Contém cristais de oxalato de cálcio em alta concentração. Pode causar inchaço severo da língua e garganta, dificuldade para respirar e engolir. Em casos graves, pode ser fatal para animais pequenos.',
      severity: 'severe'
    },
    origin: 'América Tropical',
    commonDiseases: ['Ácaros', 'Cochonilha', 'Podridão do caule'],
    tags: ['tóxica', 'interior', 'ornamental', 'perigo']
  },
  {
    id: 'p19',
    name: 'Shiitake',
    scientificName: 'Lentinula edodes',
    family: 'Omphalotaceae',
    category: 'mushroom',
    description: 'Cogumelo comestível de sabor intenso e umami. Rico em vitaminas e minerais, muito usado na culinária asiática.',
    image: '🍄',
    care: {
      light: 'low',
      waterFrequency: 1,
      humidity: 'high',
      temperature: { min: 15, max: 25 },
      soil: 'Troncos de madeira de lei ou substrato de serragem',
      fertilizeFrequency: 0,
      pruningFrequency: 0,
      tips: [
        'Cultive em troncos inoculados com esporos',
        'Mantenha umidade alta e ventilação moderada',
        'Colha quando as bordas do chapéu começarem a se curvar'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Comestível e medicinal. Rico em compostos que fortalecem o sistema imunológico.',
      severity: 'none'
    },
    origin: 'Leste Asiático',
    commonDiseases: ['Contaminação por Trichoderma', 'Mofo preto'],
    tags: ['cogumelo', 'comestível', 'medicinal', 'culinária']
  },
  {
    id: 'p20',
    name: 'Palmeira-ráfis',
    scientificName: 'Rhapis excelsa',
    family: 'Arecaceae',
    category: 'indoor',
    description: 'Palmeira elegante e compacta, perfeita para ambientes internos. De crescimento lento e baixa manutenção.',
    image: '🌴',
    care: {
      light: 'medium',
      waterFrequency: 5,
      humidity: 'medium',
      temperature: { min: 15, max: 30 },
      soil: 'Solo rico em matéria orgânica com boa drenagem',
      fertilizeFrequency: 60,
      pruningFrequency: 180,
      tips: [
        'Tolera bem ambientes com ar-condicionado',
        'Remova folhas secas na base regularmente',
        'Evite sol direto forte que queima as folhas'
      ]
    },
    toxicity: {
      toxic: false,
      toxicToHumans: false,
      toxicToPets: false,
      details: 'Não tóxica. Segura para todas as situações.',
      severity: 'none'
    },
    origin: 'China e Japão',
    commonDiseases: ['Ácaros', 'Cochonilha de escama'],
    tags: ['palmeira', 'interior', 'elegante', 'ar-condicionado']
  }
];

export const categoryLabels: Record<string, string> = {
  indoor: 'Interior',
  outdoor: 'Exterior',
  succulent: 'Suculentas',
  herb: 'Ervas',
  flower: 'Flores',
  tree: 'Árvores',
  mushroom: 'Cogumelos',
  vegetable: 'Hortaliças',
  fruit: 'Frutas',
  aquatic: 'Aquáticas',
};

export const categoryIcons: Record<string, string> = {
  indoor: '🏠',
  outdoor: '🌳',
  succulent: '🌵',
  herb: '🌱',
  flower: '🌸',
  tree: '🌲',
  mushroom: '🍄',
  vegetable: '🥬',
  fruit: '🍎',
  aquatic: '💧',
};
