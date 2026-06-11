import { notFound } from 'next/navigation'
import DestinationClient from './DestinationClient'

// Define all destinations with their details
const allDestinations = {
  'bwindi-impenetrable-forest': {
    name: 'Bwindi Impenetrable Forest',
    tag: 'Gorilla Trekking',
    heroImage: '/images/destination/bwindi.avif',
    galleryImages: [
      '/images/destination/bwindi-gallery-1.jpg',
      '/images/destination/bwindi-gallery-2.jpg',
      '/images/destination/bwindi-gallery-3.jpg',
    ],
    shortDescription: 'Home to half of the world\'s mountain gorillas.',
    fullDescription: `Bwindi Impenetrable National Park is a UNESCO World Heritage Site located in southwestern Uganda. It's renowned for its exceptional biodiversity and is home to approximately half of the world's remaining mountain gorillas. The park covers 331 square kilometers of dense jungle, making it one of Africa's most ancient and biologically diverse rainforests.

    The name "Bwindi" comes from the local word "Mubwindi" meaning "dark place" due to the thick vegetation that blocks out much of the sunlight. This impenetrable forest creates a mystical atmosphere perfect for gorilla trekking adventures.

    Visiting Bwindi offers a once-in-a-lifetime opportunity to observe mountain gorillas in their natural habitat. The experience includes trekking through the dense forest with expert guides, spending one precious hour with a gorilla family, and learning about conservation efforts.`,
    duration: '3-4 hours trekking',
    groupSize: '8 people maximum',
    rating: 4.9,
    bestTime: 'June to August and December to February',
    attractions: [
      'Mountain Gorilla Trekking',
      'Batwa Cultural Experience',
      'Bird Watching (350+ species)',
      'Nature Walks',
      'Waterfall Hikes',
      'Forest Canopy Walk',
    ],
    activities: [
      'Gorilla Habituation Experience',
      'Guided Forest Walks',
      'Community Village Tours',
      'Bird Watching Tours',
      'Waterfall Trail Hike',
      'Cultural Performances',
    ],
    accommodations: [
      'Sanctuary Gorilla Forest Camp (Luxury)',
      'Bwindi Lodge (Luxury)',
      'Mahogany Springs Lodge (Mid-range)',
      'Silverback Lodge (Mid-range)',
      'Broadbill Forest Camp (Budget)',
    ],
    gettingThere: `By Road: 8-9 hours drive from Kampala/Entebbe through beautiful landscapes. Daily flights available from Entebbe to Kihihi or Kisoro airstrips (1-2 hours), followed by 1-2 hours drive to the park.`,
    tips: [
      'Book gorilla permits well in advance (months before)',
      'Wear sturdy hiking boots and long trousers',
      'Carry rain gear as rain is common',
      'Hire a porter for extra support',
      'Bring plenty of water and snacks',
      'Charge your camera fully',
    ],
  },
  'queen-elizabeth-np': {
    name: 'Queen Elizabeth National Park',
    tag: 'Wildlife Safari',
    heroImage: '/images/destination/Queen-N-P.webp',
    galleryImages: [
      '/images/destination/queen-gallery-1.jpg',
      '/images/destination/queen-gallery-2.jpg',
      '/images/destination/queen-gallery-3.jpg',
    ],
    shortDescription: 'Tree-climbing lions and abundant wildlife.',
    fullDescription: `Queen Elizabeth National Park is Uganda's most popular savanna park, spanning 1,978 square kilometers across western Uganda. Established in 1952, the park is named after Queen Elizabeth II and offers diverse ecosystems including savanna, wetlands, and forests.

    The park is famous for its tree-climbing lions in the Ishasha sector, large herds of elephants, and over 600 bird species. The Kazinga Channel connects Lake Edward and Lake George, providing incredible boat safari opportunities with the highest concentration of hippos in Africa.

    This park offers classic African safari experiences with dramatic landscapes, including volcanic craters, grassy plains, and tropical forest.`,
    duration: 'Full day safari',
    groupSize: '15 people maximum',
    rating: 4.8,
    bestTime: 'Dry season (June-July and January-February)',
    attractions: [
      'Tree-climbing Lions (Ishasha sector)',
      'Kazinga Channel Boat Cruise',
      'Volcanic Crater Lakes',
      'Kyambura Gorge Chimpanzees',
      'Maramagambo Forest',
      'Katwe Salt Lake',
    ],
    activities: [
      'Game Drives (morning and evening)',
      'Boat Safari on Kazinga Channel',
      'Chimpanzee Trekking',
      'Nature Walks',
      'Bird Watching',
      'Salt Mining Experience',
    ],
    accommodations: [
      'Mweya Safari Lodge (Luxury)',
      'Kyambura Gorge Lodge (Luxury)',
      'Elephant Plains Lodge (Mid-range)',
      'Simba Safari Camp (Mid-range)',
      'Pumba Safari Cottages (Budget)',
    ],
    gettingThere: `By Road: 6-7 hours from Kampala via Mbarara. Flights available from Entebbe to Mweya or Kasese airstrips (1 hour).`,
    tips: [
      'Book early morning game drives for best wildlife viewing',
      'Don\'t miss the Kazinga Channel boat cruise',
      'Spend time in Ishasha sector for tree-climbing lions',
      'Carry binoculars for bird watching',
      'Bring sunscreen and a hat',
    ],
  },
  'murchison-falls': {
    name: 'Murchison Falls',
    tag: 'Waterfalls',
    heroImage: '/images/destination/Murchison_Falls.jpg',
    galleryImages: [
      '/images/destination/murchison-gallery-1.jpg',
      '/images/destination/murchison-gallery-2.jpg',
    ],
    shortDescription: 'The mighty Nile explodes through a narrow gorge.',
    fullDescription: `Murchison Falls National Park is Uganda's largest and oldest conservation area, located in northwestern Uganda. The park is named after the spectacular Murchison Falls, where the Nile River forces its way through a 7-meter wide gorge, creating a thunderous cascade of water.

    Covering 3,893 square kilometers, the park is bisected by the Nile River, providing unique safari experiences on both banks. The park is home to four of the "Big Five" (lions, leopards, elephants, buffaloes) and offers incredible boat cruises to the base of the falls.

    The falls were named after Sir Roderick Murchison, president of the Royal Geographical Society, and were famously visited by explorers John Speke and James Grant in 1862.`,
    duration: '2-3 hours boat cruise',
    groupSize: '12 people maximum',
    rating: 4.9,
    bestTime: 'December to February and June to September',
    attractions: [
      'Murchison Falls Waterfall',
      'Boat Cruise to the Falls',
      'Delta Point (Nile Delta)',
      'Karuma Falls',
      'Rabongo Forest',
      'Budongo Forest (Chimpanzees)',
    ],
    activities: [
      'Launch Trip to the Base of Falls',
      'Hike to Top of Falls',
      'Game Drives in Northern Bank',
      'Chimpanzee Trekking in Budongo',
      'Bird Watching (450+ species)',
      'Sport Fishing',
    ],
    accommodations: [
      'Paraa Safari Lodge (Luxury)',
      'Chobe Safari Lodge (Luxury)',
      'Baker\'s Lodge (Mid-range)',
      'Red Chilli Rest Camp (Budget)',
      'Sambiya River Lodge (Budget)',
    ],
    gettingThere: `By Road: 4-5 hours from Kampala via Masindi. Charter flights available from Entebbe to Pakuba or Paraa airstrips (1.5 hours).`,
    tips: [
      'Take the boat cruise - it\'s the best experience',
      'Hike to the top of the falls for amazing views',
      'Visit the northern bank for better wildlife viewing',
      'Stay overnight to do morning and evening game drives',
      'Bring a waterproof camera for boat trips',
    ],
  },
  'jinja-nile': {
    name: 'Jinja & The Nile',
    tag: 'Adventure',
    heroImage: '/images/destination/jinja-bridge.webp',
    galleryImages: [
      '/images/destination/jinja-gallery-1.jpg',
      '/images/destination/jinja-gallery-2.jpg',
      '/images/destination/jinja-gallery-3.jpg',
    ],
    shortDescription: 'White-water rafting on the Nile.',
    fullDescription: `Jinja, known as the "Adventure Capital of East Africa," is a charming town located on the shores of Lake Victoria, where the famous Nile River begins its 6,650km journey to the Mediterranean Sea.

    The town is built on the site of an ancient fishing village and became famous after John Speke identified Ripon Falls as the source of the Nile in 1862. Today, Jinja offers world-class white-water rafting, bungee jumping, kayaking, and other adrenaline activities.

    Beyond adventure, Jinja offers rich cultural experiences, beautiful colonial architecture, and the calm source of the Nile boat trip.`,
    duration: 'Full day activities',
    groupSize: '20 people maximum',
    rating: 4.7,
    bestTime: 'All year round (best during dry months)',
    attractions: [
      'Source of the Nile',
      'Itanda Falls (Grade 5 rapids)',
      'Bujagali Falls',
      'Colonial Architecture',
      'Nile River Beaches',
      'Local Markets',
    ],
    activities: [
      'White Water Rafting (Grade 3-5)',
      'Bungee Jumping (44m high)',
      'Kayaking',
      'Boat Cruises to Source',
      'Quad Biking',
      'Horseback Riding',
    ],
    accommodations: [
      'Jinja Nile Resort (Luxury)',
      'Wildwaters Lodge (Luxury on island)',
      'The Haven (Mid-range)',
      'Nile River Camp (Budget)',
      'Adrift Camp (Adventure focused)',
    ],
    gettingThere: `By Road: 2-3 hours from Kampala/Entebbe. Regular buses and taxis available. Chartered flights can land at Jinja Airfield.`,
    tips: [
      'Book rafting with reputable companies',
      'Go during low water levels for safer rafting',
      'Wear secure footwear for water activities',
      'Bring a change of clothes and towel',
      'Don\'t miss the sunset boat cruise',
    ],
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(allDestinations).map((slug) => ({
    slug,
  }))
}

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params
  const destination = allDestinations[slug as keyof typeof allDestinations]

  if (!destination) {
    notFound()
  }

  // Pass the data to the client component
  return <DestinationClient destination={destination} />
}