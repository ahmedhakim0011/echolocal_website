/* Every outside image used on the site, with its source and license. Listed on /licenses. */
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  creator: string;
  sourceName: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  /** Required by the license, so it is shown next to the image as well as on /licenses. */
  note?: string;
};

const UNSPLASH = { sourceName: 'Unsplash', license: 'Unsplash License', licenseUrl: 'https://unsplash.com/license' };

export const images = {
  microphone: {
    ...UNSPLASH,
    src: '/assets/blog/microphone-room.jpg', width: 1600, height: 1063,
    alt: 'A silver studio microphone in a shock mount, in front of a blurred, colorful painting.',
    creator: 'Michal Czyz',
    sourceUrl: 'https://unsplash.com/photos/gray-microphone-in-room-ALM7RNZuDH8',
  },
  recorder: {
    src: '/assets/blog/microcassette-recorder.jpg', width: 1600, height: 1200,
    alt: 'A silver Sony microcassette recorder on a dark table, with a microcassette beside it.',
    creator: 'Mk2010',
    sourceName: 'Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/w/index.php?curid=151953520',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    note: 'Resized.',
  },
  studio: {
    ...UNSPLASH,
    src: '/assets/blog/studio-microphone.jpg', width: 1600, height: 900,
    alt: 'A broadcast microphone on a boom arm in a radio studio, lit in warm red tones.',
    creator: 'Jacob Hodgson',
    sourceUrl: 'https://unsplash.com/photos/vintage-microphone-in-a-recording-studio-Jymh4EctxLs',
  },
  camera: {
    ...UNSPLASH,
    src: '/assets/blog/camera-speaker.jpg', width: 1600, height: 1200,
    alt: 'A camera on a tripod with a furry shotgun microphone on top, filming a speaker shown on its rear screen.',
    creator: 'Albert Stoynov',
    sourceUrl: 'https://unsplash.com/photos/a-camera-with-a-microphone-attached-to-it-QEf3mq665qU',
  },
  lecture: {
    ...UNSPLASH,
    src: '/assets/blog/lecture-hall.jpg', width: 1600, height: 900,
    alt: 'Students at wooden desks in a lecture hall, looking at their phones and talking.',
    creator: 'Vitaly Gariev',
    sourceUrl: 'https://unsplash.com/photos/students-using-phones-in-a-lecture-hall-sp6F_ox9Ph8',
  },
  airplane: {
    src: '/assets/blog/airplane-window.jpg', width: 960, height: 641,
    alt: 'The view through an airplane window at dusk, with the wing above a layer of cloud.',
    creator: 'Suhyeon Choi',
    sourceName: 'StockSnap',
    sourceUrl: 'https://stocksnap.io/photo/airplane-window-91ZWDHRPM8',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
} satisfies Record<string, SiteImage>;
