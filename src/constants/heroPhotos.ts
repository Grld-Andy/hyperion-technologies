/** Stock photos (Unsplash licence). Swap for photos of real Hyperion classes when available. */
const photo = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=75&auto=format&fit=crop`;

export const heroPhotos = {
  learning: {
    src: photo('1531482615713-2afd69097998', 1400),
    alt: 'Two people working through a problem together at a computer',
  },
  patchPanel: {
    src: photo('1544197150-b99a580bb7a8', 640),
    alt: 'Blue network cables plugged into a patch panel',
  },
  rack: {
    src: photo('1698668975271-2ba9a323be6b', 480),
    alt: 'Network switches in a rack, neatly cabled',
  },
  technician: {
    src: photo('1785682117029-86171f64c826', 480),
    alt: 'Technician wiring equipment with hand tools',
  },
  serverRoom: {
    src: photo('1573164713988-8665fc963095', 900),
    alt: 'Engineer with a laptop beside a row of servers',
  },
};
