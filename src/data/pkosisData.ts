export interface MemberItem {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface DivisionItem {
  title: string;
  field: string;
  coordinator: string;
  secretaryCoordinator: string;
  image: string;
}

export interface ProgramItem {
  title: string;
  date: string;
  category: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: number;
  image: string;
  category: 'app' | 'card';
  label: string;
}

export const pkMembers: MemberItem[] = [
  {
    name: 'Cindy Guinevere',
    role: 'President',
    quote: '"Speak up, Stand up, Serve all."',
    image: '/assets/img/foto/cindy.jpg',
  },
  {
    name: 'Lim Michael',
    role: 'Vice President 1',
    quote: '"It always seems impossible until it\'s done."',
    image: '/assets/img/foto/lim.jpg',
  },
  {
    name: 'Filadelfia Abigail',
    role: 'Vice President 2',
    quote: '"It\'s about inspiring and influencing others."',
    image: '/assets/img/foto/fila.jpg',
  },
  {
    name: 'Beauty Bahry',
    role: 'Secretary',
    quote: '"Keep it clear, keep it moving."',
    image: '/assets/img/foto/beauty.jpg',
  },
  {
    name: 'Naila Eka',
    role: 'Deputy Secretary 1',
    quote: '"Guided by purpose."',
    image: '/assets/img/foto/naila.jpg',
  },
  {
    name: 'Adrian Semuel',
    role: 'Deputy Secretary 2',
    quote: '"Lead with empathy, serve with faith."',
    image: '/assets/img/foto/adrian.jpg',
  },
];

export const osisMembers: MemberItem[] = [
  {
    name: 'Adeleida Joy',
    role: 'President',
    quote: '"Embracing diversity to achieve one intention."',
    image: '/assets/img/foto/adel.jpg',
  },
  {
    name: 'Renata Abygael',
    role: 'Vice President 1',
    quote: '"Creating true impacts is a must."',
    image: '/assets/img/foto/renata.jpg',
  },
  {
    name: 'Marvel Alfreno',
    role: 'Vice President 2',
    quote: '"Lead with integrity, serving with faith and purpose."',
    image: '/assets/img/foto/marvel.jpg',
  },
  {
    name: 'Ezekiel Natan',
    role: 'Vice President 3',
    quote: '"Trust and Consistency is number 1."',
    image: '/assets/img/foto/ezekiel.jpg',
  },
  {
    name: 'Keyra Heliana',
    role: 'Secretary',
    quote: '"Small notes, big impacts."',
    image: '/assets/img/foto/keyra.jpg',
  },
  {
    name: 'Sheryl Adelia',
    role: 'Deputy Secretary 1',
    quote: '"Behind every great team is great organization."',
    image: '/assets/img/foto/sheryl.png',
  },
  {
    name: 'Melati Tumembow',
    role: 'Deputy Secretary 2',
    quote: '"Ideas happen at one note."',
    image: '/assets/img/foto/melati.jpg',
  },
  {
    name: 'Kristenia Linkan',
    role: 'Treasurer',
    quote: '"Integrity in every number, trust in every decision."',
    image: '/assets/img/foto/kristenia.jpg',
  },
  {
    name: 'Daniel Damanik',
    role: 'Deputy Treasurer 1',
    quote: '"Guarding the funds, growing the trust."',
    image: '/assets/img/foto/daniel.jpg',
  },
  {
    name: 'Shinely Elia',
    role: 'Deputy Treasurer 2',
    quote: '"Precision, Transparency."',
    image: '/assets/img/foto/shine.jpg',
  },
];

export const divisionItems: DivisionItem[] = [
  {
    title: 'Division 1',
    field: 'Faith and Devotion to God',
    coordinator: 'Gracia Monding',
    secretaryCoordinator: 'Syalita Langi',
    image: '/assets/img/sekbid/sekbid-1.png',
  },
  {
    title: 'Division 2',
    field: 'Good Character and Morals',
    coordinator: 'Yosua Mait',
    secretaryCoordinator: 'Anastasia Pantouw',
    image: '/assets/img/sekbid/sekbid-2.png',
  },
  {
    title: 'Division 3',
    field: 'National Spirit and Patriotism',
    coordinator: 'Joshua Musak',
    secretaryCoordinator: 'Ruth Pontowulaeng',
    image: '/assets/img/sekbid/sekbid-3.png',
  },
  {
    title: 'Division 4',
    field: 'Academic, Art, and Sports Achievement',
    coordinator: 'Lovanka Abadi',
    secretaryCoordinator: 'Yemima Keren',
    image: '/assets/img/sekbid/sekbid-4.png',
  },
  {
    title: 'Division 5',
    field: 'Democracy, Human Rights, and Leadership',
    coordinator: 'Kasih Ladjoma',
    secretaryCoordinator: 'Rifo Teneh',
    image: '/assets/img/sekbid/sekbid-5.png',
  },
  {
    title: 'Division 6',
    field: 'Creativity and Entrepreneurship',
    coordinator: 'Victoria Shabrina',
    secretaryCoordinator: 'Marva Rumondor',
    image: '/assets/img/sekbid/sekbid-6.png',
  },
  {
    title: 'Division 7',
    field: 'Health, Cleanliness, and Environment',
    coordinator: 'Maureen Runtuwene',
    secretaryCoordinator: 'Prima Wibowo',
    image: '/assets/img/sekbid/sekbid-7.png',
  },
  {
    title: 'Division 8',
    field: 'Information and Communication Technology',
    coordinator: 'Stefany Rantung',
    secretaryCoordinator: 'Andrew Tehupring',
    image: '/assets/img/sekbid/sekbid-8.png',
  },
  {
    title: 'Division 9',
    field: 'Literature and Culture',
    coordinator: 'Michelle Mamahit',
    secretaryCoordinator: 'Pretty Neca',
    image: '/assets/img/sekbid/sekbid-9.png',
  },
  {
    title: 'Division 10',
    field: 'Social Services and Community Development',
    coordinator: 'Bridget Mamangkey',
    secretaryCoordinator: 'Privaldo Maramis',
    image: '/assets/img/sekbid/sekbid-10.png',
  },
];

export const programItems: ProgramItem[] = [
  {
    title: 'SMANSA CUP 2025',
    date: 'August 14 - September 10, 2025',
    category: 'External Programs',
    description:
      'Smansa Cup SMA Negeri 1 Manado 2025 is a student sports event held from August 21 to September 19, featuring basketball competitions among high school and vocational school teams across North Sulawesi. More than just a tournament, it celebrates the school’s 65th anniversary while promoting talent, friendship, and sportsmanship among students.',
    image: '/assets/img/program/smansacup.jpg',
  },
  {
    title: 'Student Organization Training (LDKO)',
    date: 'February 3 - February 6, 2025',
    category: 'Internal Programs',
    description:
      'Student council leadership trainings aim to strengthen leadership skills by focusing on teamwork, communication, organization, and decision-making, helping student leaders manage programs effectively and serve as role models.',
    image: '/assets/img/program/ldko25.jpeg',
  },
  {
    title: 'Social Services',
    date: 'May 25, 2025',
    category: 'External Programs',
    description:
      'Social service activity is a program that encourages students to care for the community. It includes charity events, visits to orphanages, fundraising, or environmental actions such as tree planting and clean-up campaigns to foster empathy, solidarity, and social responsibility.',
    image: '/assets/img/program/baksos.jpeg',
  },
  {
    title: 'School Orientation',
    date: 'June 16 - June 21, 2025',
    category: 'Internal Programs',
    description:
      'School orientation by PK OSIS and student representatives is a welcoming program for new students. It helps them adapt to the school environment, introduces rules, facilities, and extracurricular activities, and builds a sense of belonging through motivational sessions and group activities.',
    image: '/assets/img/program/mpls.jpeg',
  },
  {
    title: 'Annual Meetings',
    date: 'May 31, 2025',
    category: 'Internal Programs',
    description:
      'The Annual Meeting of the Student Council is a yearly forum to review past programs, evaluate results, and plan new activities. It also strengthens teamwork and ensures the council continues to support the school community.',
    image: '/assets/img/program/rapat-perdana.jpg',
  },
  {
    title: 'Teachers Day',
    date: 'November 20, 2025',
    category: 'Internal Programs',
    description:
      'Teachers’ Day program is a school event dedicated to appreciating and honoring teachers. It includes student performances, speeches, and ceremonies to express gratitude, highlighting respect for teachers and celebrating their role in guiding and inspiring students.',
    image: '/assets/img/program/teacher.jpeg',
  },
  {
    title: 'PK-OSIS Inauguration',
    date: 'May 24, 2025',
    category: 'Internal Programs',
    description:
      'PK-OSIS Inauguration Day is a formal event where new student council members are introduced, take their oath, and officially begin their leadership period. It marks the start of their responsibilities and symbolizes the transition of student leadership.',
    image: '/assets/img/program/pelantikan.jpeg',
  },
  {
    title: 'Fit and Fun SMANSA',
    date: 'January 4 - January 10, 2025',
    category: 'Internal Programs',
    description:
      'Fit and Fun SMANSA is a post-exam student activity featuring sports competitions like futsal, basketball, and volleyball. It provides fun, relaxation, and teamwork while helping students refresh after exams.',
    image: '/assets/img/program/fitfun.jpeg',
  },
  {
    title: 'Cheer And Chill SMANSA',
    date: 'July 14 - July 18, 2025',
    category: 'Internal Programs',
    description:
      'Cheer and Chill is a quiz competition where students show general knowledge skills, teamwork, and quick thinking.',
    image: '/assets/img/program/cnc.png',
  },
];

export const galleryItems: GalleryItem[] = [
  { id: 1, image: '/assets/img/portfolio/portfolio-1.jpg', category: 'card', label: 'Outside Activities' },
  { id: 2, image: '/assets/img/portfolio/portfolio-2.png', category: 'app', label: 'School Activities' },
  { id: 3, image: '/assets/img/portfolio/portfolio-3.jpg', category: 'card', label: 'Outside Activities' },
  { id: 4, image: '/assets/img/portfolio/portfolio-4.jpg', category: 'app', label: 'School Activities' },
  { id: 5, image: '/assets/img/portfolio/portfolio-5.jpg', category: 'card', label: 'Outside Activities' },
  { id: 6, image: '/assets/img/portfolio/portfolio-6.jpg', category: 'app', label: 'School Activities' },
  { id: 7, image: '/assets/img/portfolio/portfolio-7.jpg', category: 'app', label: 'School Activities' },
  { id: 8, image: '/assets/img/portfolio/portfolio-8.jpg', category: 'card', label: 'Outside Activities' },
  { id: 9, image: '/assets/img/portfolio/portfolio-9.jpg', category: 'card', label: 'Outside Activities' },
];
