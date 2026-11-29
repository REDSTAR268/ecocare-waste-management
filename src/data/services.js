
import wasteCollectionImage from '../assets/waste-collection.webp'
import plasticRecyclingImage from '../assets/plastic-recycling.jpg'
import paperRecyclingImage from '../assets/paper-recycling.jpg'
import electronicWasteImage from '../assets/electronic-waste.jpg'
import commercialWasteImage from '../assets/commercial-waste.jpg'

const services = [
  {
    id: 1,
    title: 'Household Waste Collection',
    category: 'Collection',
    description:
      'Convenient waste collection for homes, helping families maintain clean and healthy living environments.',
    details: 'For homes and residential communities',
    image: wasteCollectionImage,
    imageAlt: 'Waste collection and recycling containers',
  },
  {
    id: 2,
    title: 'Plastic Recycling',
    category: 'Recycling',
    description:
      'Collect and sort plastic materials so they can be processed and reused instead of becoming pollution.',
    details: 'For plastic bottles and containers',
    image: plasticRecyclingImage,
    imageAlt: 'Plastic recycling materials',
  },
  {
    id: 3,
    title: 'Paper Recycling',
    category: 'Recycling',
    description:
      'Recycle newspapers, cardboard, and other suitable paper products to reduce unnecessary waste.',
    details: 'For paper, newspapers, and cardboard',
    image: paperRecyclingImage,
    imageAlt: 'Paper and printed materials',
  },
  {
    id: 4,
    title: 'Electronic Waste Disposal',
    category: 'Special Disposal',
    description:
      'Responsible handling of unwanted electronic equipment through appropriate collection and recycling channels.',
    details: 'For computers, phones, and electronics',
    image: electronicWasteImage,
    imageAlt: 'Electronic equipment',
  },
  {
    id: 5,
    title: 'Commercial Waste Collection',
    category: 'Collection',
    description:
      'Waste collection solutions for offices, shops, and other businesses that need organized waste management.',
    details: 'For offices, shops, and businesses',
    image: commercialWasteImage,
    imageAlt: 'Commercial and industrial environment',
  },
]

export default services
