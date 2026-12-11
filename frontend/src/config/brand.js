const SHARED_DATA = {
  tamilName: 'ஆஸ்கர் இன்ஸ்டிடியூட் ஆப் சயின்ஸ் அண்ட் மேனேஜ்மென்ட்',
  trustName: 'Oscar Charitable Trust',
  logo: '/oscar-icon.jpg',
  phone: '+91 98422 27185',
  email: 'info@oscarinstitution.in',
  website: 'https://oscarinstitution.in/',
  address:
    'Suba Nagar Main Road, near New Bus Stand, New Town, Kovilpatti, Inam Maniyachi, Tamil Nadu 628502',
  shortAddress: 'Suba Nagar Main Road, near New Bus Stand, Kovilpatti 628502',
  lat: 9.1831148,
  lng: 77.8491247,
  googleRating: {
    value: 4.4,
    count: 62,
    checkedOn: '2026-12',
  },
  video: {
    id: 'soH_rqoVvFw',
    title: 'Oscar Institute of Science and Management - Campus Walkthrough Preview',
    watchUrl: 'https://youtu.be/soH_rqoVvFw',
  },
  maps: {
    shareUrl:
      'https://www.google.com/maps/place/Oscar+Institute+of+Science+and+Management/@9.1831148,77.8491247,17z/data=!3m1!4b1!4m6!3m5!1s0x3b06b23d5be84d11:0xcd3f383c5d2c839a!8m2!3d9.1831148!4d77.8491247!16s%2Fg%2F11c57y8f_6',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9.1831148,77.8491247',
    embedSrc:
      'https://www.google.com/maps?q=9.1831148,77.8491247(Oscar%20Institute%20of%20Science%20and%20Management)&ll=9.1831148,77.8491247&z=18&hl=en&output=embed',
    officialEmbedSrc: '',
  },
  campuses: [
    { id: 'kovilpatti', name: 'Kovilpatti Main Campus', enabled: true },
    { id: 'branch-2', name: 'Additional Branch 2', enabled: false },
    { id: 'branch-3', name: 'Additional Branch 3', enabled: false },
    { id: 'branch-4', name: 'Additional Branch 4', enabled: false },
  ],
  openingHours: '',
};

export const BRAND_OPTIONS = {
  oscar: {
    ...SHARED_DATA,
    key: 'oscar',
    name: 'Oscar Institute of Science and Management',
    shortName: 'Oscar Institute',
    tagline: 'We hope a brightful future',
    subTagline: 'Vocational Training & Skill Development in Catering, Hotel Management & Healthcare',
  },
};

export const ACTIVE_BRAND = BRAND_OPTIONS.oscar;
