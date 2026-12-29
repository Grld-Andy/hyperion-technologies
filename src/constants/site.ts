export const site = {
  name: 'Hyperion Technologies',
  wordmark: 'HYPERION',
  wordmarkSub: 'TECHNOLOGIES',
  tagline: "Accra's IT Training & Services Partner",
  description:
    'Hyperion Technologies delivers professional Cisco and CompTIA certification training and full-spectrum IT services in Accra, Ghana, networking, systems administration, graphics design, and application development.',
  heroDescription:
    'Hyperion Technologies delivers professional Cisco and CompTIA certification training alongside full-spectrum IT services, from networking and systems administration to graphics design and application development.',
  contact: {
    address: 'Wiaboman, Pambros Station, Weija District, Accra, Ghana, West Africa',
    addressShort: 'Wiaboman, Pambros Station, Weija District, Accra, Ghana',
    phone: '0551465014',
    whatsAppUrl: 'https://wa.me/233551465014',
    email: 'info@hyperiontechnologies.com',
    hours: [
      'Monday to Friday: 8:00 AM - 6:00 PM',
      'Saturday: 9:00 AM - 4:00 PM',
      'Sunday: Closed',
    ],
    mapLabel: 'MAP · Weija, Accra',
  },
  copyright: '© 2026 Hyperion Technologies. All rights reserved.',
  trademarkNotice:
    'Cisco, the Cisco logo, Cisco Networking Academy, CCNA, CCNP, and CCIE are trademarks or registered trademarks of Cisco Systems, Inc. CompTIA, CompTIA A+, and CompTIA Network+ are trademarks or registered trademarks of CompTIA, Inc. Hyperion Technologies is an independent training provider and is not endorsed by or affiliated with Cisco Systems, Inc. or CompTIA, Inc. unless otherwise stated.',
} as const;

/** Opens WhatsApp with the message already typed. */
export function whatsAppLink(message = "Hello Hyperion, I'd like advice on choosing a certification."): string {
  return `${site.contact.whatsAppUrl}?text=${encodeURIComponent(message)}`;
}
