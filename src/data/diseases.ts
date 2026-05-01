import { Disease } from '../types';

export const diseases: Disease[] = [
  {
    id: 'd1',
    name: 'Oídio',
    type: 'disease',
    symptoms: ['Pó branco nas folhas', 'Folhas enroladas', 'Crescimento lento', 'Folhas amareladas'],
    description: 'Fungo que forma uma camada branca e pulverulenta sobre folhas e caules. Comum em ambientes úmidos com pouca circulação de ar.',
    treatment: [
      'Remova as partes afetadas da planta',
      'Aplique fungicida à base de enxofre',
      'Pulverize solução de bicarbonato de sódio (1 colher de sopa por litro de água)',
      'Melhore a circulação de ar ao redor da planta',
      'Repita o tratamento a cada 7-10 dias até o desaparecimento'
    ],
    prevention: [
      'Mantenha boa ventilação entre as plantas',
      'Evite molhar as folhas ao regar',
      'Aplique fungicida preventivo na primavera',
      'Não plante muito próximo a outras plantas'
    ],
    severity: 'medium',
    image: '🔬'
  },
  {
    id: 'd2',
    name: 'Podridão radicular',
    type: 'disease',
    symptoms: ['Raízes escuras e moles', 'Folhas amareladas', 'Murcha geral', 'Cheiro forte no solo', 'Queda de folhas'],
    description: 'Causada por excesso de água e fungos do solo. As raízes apodrecem e a planta não consegue absorver nutrientes.',
    treatment: [
      'Retire a planta do vaso e lave as raízes',
      'Corte todas as raízes escuras e moles com tesoura esterilizada',
      'Aplique fungicida nas raízes saudáveis restantes',
      'Replante em solo novo e seco',
      'Não regue por 3-5 dias após o replantio',
      'Reduza drasticamente a frequência de rega'
    ],
    prevention: [
      'Use vasos com furos de drenagem',
      'Não deixe o prato com água acumulada',
      'Regue apenas quando o solo estiver seco ao toque',
      'Use solo com boa drenagem'
    ],
    severity: 'high',
    image: '🦠'
  },
  {
    id: 'd3',
    name: 'Cochonilha',
    type: 'pest',
    symptoms: ['Manchas brancas algodoadas', 'Substância pegajosa nas folhas', 'Formigas ao redor da planta', 'Folhas amareladas'],
    description: 'Inseto sugador que se alimenta da seiva da planta. Produz uma secreção cerosa branca e pode debilitar seriamente a planta.',
    treatment: [
      'Remova manualmente com cotonete embebido em álcool',
      'Pulverize solução de água e sabão neutro',
      'Use óleo de neem diluído (5ml por litro)',
      'Em casos graves, aplique inseticida sistêmico',
      'Repita o tratamento semanalmente por 3-4 semanas'
    ],
    prevention: [
      'Inspecione plantas novas antes de colocar junto às outras',
      'Mantenha as plantas saudáveis e bem nutridas',
      'Pulverize óleo de neem preventivamente a cada 15 dias',
      'Evite excesso de nitrogênio na adubação'
    ],
    severity: 'medium',
    image: '🐛'
  },
  {
    id: 'd4',
    name: 'Pulgões',
    type: 'pest',
    symptoms: ['Pequenos insetos agrupados', 'Folhas enroladas', 'Brotos deformados', 'Substância pegajosa', 'Fumagina negra'],
    description: 'Insetos pequenos e moles que se agrupam em brotos e partes novas da planta, sugando a seiva e transmitindo vírus.',
    treatment: [
      'Lave a planta com jato de água forte',
      'Aplique solução de água com sabão de coco',
      'Use óleo de neem diluído',
      'Introduza joaninhas (predadores naturais)',
      'Em casos graves, use inseticida piretróide'
    ],
    prevention: [
      'Plante plantas repelentes como tagetes e crisântemos',
      'Evite excesso de adubação nitrogenada',
      'Mantenha a área limpa de ervas daninhas',
      'Inspecione regularmente as partes novas da planta'
    ],
    severity: 'medium',
    image: '🐜'
  },
  {
    id: 'd5',
    name: 'Ácaros (Ácaro-rajado)',
    type: 'pest',
    symptoms: ['Pontos amarelos nas folhas', 'Teias finas sob as folhas', 'Folhas secas e quebradiças', 'Descoloração prateada'],
    description: 'Aracnídeos microscópicos que sugam a seiva das folhas. Proliferam em ambientes secos e quentes.',
    treatment: [
      'Aumente a umidade do ambiente',
      'Lave as folhas com água e sabão',
      'Aplique acaricida específico',
      'Use óleo de neem semanalmente',
      'Isole a planta afetada das demais'
    ],
    prevention: [
      'Borrife água nas folhas regularmente',
      'Mantenha umidade adequada no ambiente',
      'Não deixe as plantas em ambientes muito secos',
      'Inspecione a parte inferior das folhas regularmente'
    ],
    severity: 'medium',
    image: '🕷️'
  },
  {
    id: 'd6',
    name: 'Deficiência de Nitrogênio',
    type: 'deficiency',
    symptoms: ['Folhas inferiores amareladas', 'Crescimento lento', 'Folhas pequenas', 'Caule fino e fraco'],
    description: 'O nitrogênio é essencial para o crescimento vegetativo. Sua falta causa amarelecimento progressivo das folhas mais velhas.',
    treatment: [
      'Aplique fertilizante rico em nitrogênio (NPK 10-5-5)',
      'Use farinha de osso ou torta de mamona',
      'Adicione composto orgânico ao solo',
      'Regue com solução de ureia diluída (1g por litro)',
      'Observe a melhora em 1-2 semanas'
    ],
    prevention: [
      'Adube regularmente com fertilizante balanceado',
      'Use composto orgânico na preparação do solo',
      'Faça análise de solo periodicamente',
      'Não regue excessivamente (lixivia os nutrientes)'
    ],
    severity: 'medium',
    image: '🧪'
  },
  {
    id: 'd7',
    name: 'Deficiência de Ferro (Clorose)',
    type: 'deficiency',
    symptoms: ['Folhas novas amarelas com veias verdes', 'Crescimento atrofiado', 'Folhas pálidas', 'Queda prematura de folhas'],
    description: 'O ferro é essencial para a formação de clorofila. Sua deficiência causa amarelecimento entre as veias das folhas jovens.',
    treatment: [
      'Aplique quelato de ferro no solo',
      'Pulverize sulfato ferroso nas folhas (2g por litro)',
      'Corrija o pH do solo (deve estar entre 6.0 e 6.5)',
      'Adicione matéria orgânica ácida ao solo',
      'Use água acidificada para rega se o pH estiver alto'
    ],
    prevention: [
      'Mantenha o pH do solo adequado',
      'Use fertilizante que contenha micronutrientes',
      'Evite excesso de calcário no solo',
      'Adicione matéria orgânica regularmente'
    ],
    severity: 'medium',
    image: '🧪'
  },
  {
    id: 'd8',
    name: 'Ferrugem',
    type: 'disease',
    symptoms: ['Manchas alaranjadas nas folhas', 'Pústulas na parte inferior das folhas', 'Queda prematura de folhas', 'Enfraquecimento geral'],
    description: 'Doença fúngica que forma pústulas alaranjadas ou marrons na face inferior das folhas. Comum em períodos de alta umidade.',
    treatment: [
      'Remova e destrua as folhas afetadas',
      'Aplique fungicida à base de cobre',
      'Use calda bordalesa preventivamente',
      'Evite molhar as folhas durante a rega',
      'Melhore a circulação de ar'
    ],
    prevention: [
      'Evite molhar as folhas ao regar',
      'Mantenha boa circulação de ar',
      'Aplique fungicida preventivo no início da estação chuvosa',
      'Remova restos vegetais do solo'
    ],
    severity: 'medium',
    image: '🍂'
  },
  {
    id: 'd9',
    name: 'Mosca-branca',
    type: 'pest',
    symptoms: ['Pequenas moscas brancas voando', 'Substância pegajosa', 'Fumagina negra', 'Folhas amareladas', 'Deformação de brotos'],
    description: 'Inseto alado minúsculo que suga a seiva das folhas. Prolifera rapidamente e pode transmitir vírus às plantas.',
    treatment: [
      'Use armadilhas adesivas amarelas',
      'Aplique óleo de neem semanalmente',
      'Pulverize solução de sabão e água',
      'Use inseticida à base de piretrinas',
      'Remova e destrua plantas muito infestadas'
    ],
    prevention: [
      'Use armadilhas adesivas amarelas como monitoramento',
      'Mantenha as plantas saudáveis e bem nutridas',
      'Plante tagetes ao redor da horta',
      'Faça rotação de culturas'
    ],
    severity: 'high',
    image: '🪰'
  },
  {
    id: 'd10',
    name: 'Deficiência de Potássio',
    type: 'deficiency',
    symptoms: ['Bordas das folhas secas e marrons', 'Frutos pequenos', 'Floração reduzida', 'Caule fraco'],
    description: 'O potássio é crucial para a floração e frutificação. Sua falta causa ressecamento das bordas das folhas e reduz a produtividade.',
    treatment: [
      'Aplique fertilizante rico em potássio (NPK 5-5-10)',
      'Use cinza de madeira como fonte natural',
      'Adicione sulfato de potássio ao solo',
      'Aplique banana decomposta no solo',
      'Observe melhora em 2-3 semanas'
    ],
    prevention: [
      'Use fertilizante balanceado regularmente',
      'Adicione composto orgânico ao solo',
      'Evite solo muito arenoso que perde potássio',
      'Faça análise de solo anualmente'
    ],
    severity: 'medium',
    image: '🧪'
  }
];
