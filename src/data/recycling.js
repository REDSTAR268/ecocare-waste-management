
const recyclingCategories = [
  {
    id: 'plastic',
    name: 'Plastic',
    icon: '♻️',
    examples: 'Bottles, containers, food packaging',
    description:
      'Plastic materials can often be recycled into new products when they are properly sorted.',
    instructions: [
      'Empty all bottles and containers.',
      'Rinse away leftover food or liquid.',
      'Separate recyclable plastics from general waste.',
      'Place them in the appropriate recycling container.',
    ],
    tip: 'Check the recycling instructions in your local area because not every type of plastic is accepted.',
  },
  {
    id: 'paper',
    name: 'Paper',
    icon: '📄',
    examples: 'Newspapers, cardboard, office paper',
    description:
      'Recycling paper helps reduce the demand for new paper materials and reduces waste.',
    instructions: [
      'Keep paper clean and dry.',
      'Flatten cardboard boxes.',
      'Remove plastic wrapping and other non-paper materials.',
      'Place paper products together for collection.',
    ],
    tip: 'Wet or heavily contaminated paper may not be suitable for recycling.',
  },
  {
    id: 'glass',
    name: 'Glass',
    icon: '🍾',
    examples: 'Glass bottles and jars',
    description:
      'Glass containers can be recycled into new glass products when accepted by local facilities.',
    instructions: [
      'Empty glass containers.',
      'Rinse away food and drink residue.',
      'Keep glass separate from other materials.',
      'Follow local instructions for safe glass collection.',
    ],
    tip: 'Do not place broken glass loose in ordinary recycling bags.',
  },
  {
    id: 'metal',
    name: 'Metal',
    icon: '🥫',
    examples: 'Aluminium cans and steel food tins',
    description:
      'Many metal containers can be recycled and processed into new metal products.',
    instructions: [
      'Empty cans and tins completely.',
      'Rinse away food residue.',
      'Allow containers to dry.',
      'Separate metal from other waste materials.',
    ],
    tip: 'Sharp edges can cause injuries, so handle cans carefully.',
  },
  {
    id: 'organic',
    name: 'Organic Waste',
    icon: '🌱',
    examples: 'Fruit peels, vegetable scraps, leaves',
    description:
      'Suitable organic materials can be composted and turned into useful soil improvements.',
    instructions: [
      'Separate food scraps from plastic and metal.',
      'Collect suitable fruit and vegetable scraps.',
      'Add leaves and other suitable garden materials.',
      'Use an appropriate composting method.',
    ],
    tip: 'Meat, dairy, and cooked food should only be composted where the chosen system accepts them.',
  },
  {
    id: 'electronic',
    name: 'Electronic Waste',
    icon: '💻',
    examples: 'Phones, computers, cables, small appliances',
    description:
      'Electronic waste needs special handling because devices may contain materials that require controlled recycling.',
    instructions: [
      'Keep unwanted electronics separate from household waste.',
      'Do not dismantle devices yourself.',
      'Use an approved electronic-waste collection service.',
      'Ask the collection provider about safe data removal before handing over devices.',
    ],
    tip: 'Never put batteries or electronic devices into ordinary household recycling bins.',
  },
]

export default recyclingCategories
