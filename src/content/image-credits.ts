/**
 * Licence and attribution registry for every third-party image used on the
 * site. Each entry is shown beneath the figure that uses it and collected on
 * /sources. All files are stored locally under /public/images/medical –
 * nothing is hotlinked, and the site makes no third-party requests.
 */
export interface ImageCredit {
  /** Local file path under /public. */
  src: string;
  width: number;
  height: number;
  author: string;
  sourceLabel: string;
  sourceUrl: string;
  licenseName: string;
  licenseUrl: string;
}

export const IMAGE_CREDITS = {
  middleEarBlausen: {
    src: '/images/medical/middle-ear-blausen.jpg',
    width: 1600,
    height: 1600,
    author: 'Blausen.com staff (BruceBlaus), Blausen Medical',
    sourceLabel: 'Medical gallery of Blausen Medical 2014, WikiJournal of Medicine 1(2)',
    sourceUrl: 'https://doi.org/10.15347/wjm/2014.010',
    licenseName: 'Free-use licence (VRT-confirmed); attribution required as Blausen.com staff 2014',
    licenseUrl: 'https://doi.org/10.15347/wjm/2014.010',
  },
  innerEarBlausen: {
    src: '/images/medical/inner-ear-blausen.jpg',
    width: 960,
    height: 960,
    author: 'Blausen.com staff (BruceBlaus), Blausen Medical',
    sourceLabel: 'Medical gallery of Blausen Medical 2014, WikiJournal of Medicine 1(2)',
    sourceUrl: 'https://doi.org/10.15347/wjm/2014.010',
    licenseName: 'Free-use licence (VRT-confirmed); attribution required as Blausen.com staff 2014',
    licenseUrl: 'https://doi.org/10.15347/wjm/2014.010',
  },
  cochleaOpenStax: {
    src: '/images/medical/cochlea-openstax.jpg',
    width: 1018,
    height: 978,
    author: 'OpenStax',
    sourceLabel: 'Biology 2e, Figure 36.4.3 – Hearing and vestibular sensation',
    sourceUrl: 'https://openstax.org/details/books/biology-2e',
    licenseName: 'Creative Commons Attribution 4.0 (CC BY 4.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  vestibularOpenStax: {
    src: '/images/medical/vestibular-labyrinth-openstax.jpg',
    width: 544,
    height: 432,
    author: 'OpenStax (modification of work by NIH)',
    sourceLabel: 'Biology 2e, Figure 36.4.4 – Hearing and vestibular sensation',
    sourceUrl: 'https://openstax.org/details/books/biology-2e',
    licenseName: 'Creative Commons Attribution 4.0 (CC BY 4.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  gray923: {
    src: '/images/medical/gray923-cochlea-vestibule.jpg',
    width: 600,
    height: 434,
    author: 'Henry Gray; Henry Vandyke Carter (illustrator)',
    sourceLabel: "Gray's Anatomy, 20th edition (1918), Plate 923 – the cochlea and vestibule from above",
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gray923.png',
    licenseName: 'Public domain (author died 1897; published 1918)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Public_domain',
  },
  gray788: {
    src: '/images/medical/gray788-facial-nerve.png',
    width: 652,
    height: 600,
    author: 'Henry Gray; Henry Vandyke Carter (illustrator)',
    sourceLabel: "Gray's Anatomy, 20th edition (1918), Plate 788 – plan of the facial and intermediate nerves",
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gray788.png',
    licenseName: 'Public domain (author died 1897; published 1918)',
    licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Public_domain',
  },
  bellsPalsyLynch: {
    src: '/images/medical/bells-palsy-diagram.jpg',
    width: 500,
    height: 722,
    author: 'Patrick J. Lynch, medical illustrator (Yale University School of Medicine); C. Carl Jaffe, MD',
    sourceLabel: "Bell's palsy diagram – Yale Center for Advanced Instructional Media",
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bells_palsy_diagram.svg',
    licenseName: 'Creative Commons Attribution 2.5 (CC BY 2.5)',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.5/',
  },
  beirowskiWallerian: {
    src: '/images/medical/wallerian-degeneration-pns.jpg',
    width: 1000,
    height: 1415,
    author: 'Bogdan Beirowski et al.',
    sourceLabel: 'Wallerian degeneration in cut and crushed peripheral nerve – BMC Neuroscience 2005, 6:6',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wallerian_degeneration_in_cut_and_crushed_PNS_nerve.jpg',
    licenseName: 'Creative Commons Attribution 2.0 (CC BY 2.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  cn7Lynch: {
    src: '/images/medical/cn7-lynch.png',
    width: 500,
    height: 627,
    author: 'Patrick J. Lynch, medical illustrator (Yale University School of Medicine); C. Carl Jaffe, MD',
    sourceLabel: 'Cranial nerve VII (facial nerve), Yale Center for Advanced Instructional Media',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cranial_nerve_VII.svg',
    licenseName: 'Creative Commons Attribution 2.5 (CC BY 2.5)',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.5/',
  },
  ramsayHuntSigns: {
    src: '/images/medical/ramsay-hunt-signs.png',
    width: 512,
    height: 331,
    author: 'Worme M, Chada R, Lavallee L',
    sourceLabel: 'Illustration of Ramsay Hunt syndrome type II (auricle vesicles, facial palsy) – Cases Journal, via OpenI',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ramsey_Hunt_Syndrome.png',
    licenseName: 'Creative Commons Attribution 2.0 (CC BY 2.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  ldlSheldrake: {
    src: '/images/medical/ldl-audiogram-hyperacusis.jpg',
    width: 386,
    height: 325,
    author: 'Jacqueline Sheldrake; Peter U. Diehl; Roland Schaette',
    sourceLabel: "Loudness discomfort levels (LDLs): group data of hyperacusis patients – ‘Audiometric Characteristics of Hyperacusis Patients’, Frontiers in Neurology 2015, 6:105",
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:LDL-Audiogram.jpg',
    licenseName: 'Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0) – source article is CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  cochleaCrosssection: {
    src: '/images/medical/cochlea-crosssection.png',
    width: 960,
    height: 796,
    author: 'Fred the Oyster (vector), based on original artwork by Oarih',
    sourceLabel: 'Cross section of the cochlea (scala media, scala vestibuli, scala tympani, organ of Corti)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cochlea-crosssection.svg',
    licenseName: 'Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
} as const satisfies Record<string, ImageCredit>;

export type ImageCreditId = keyof typeof IMAGE_CREDITS;

export const ALL_IMAGE_CREDITS: ImageCredit[] = Object.values(IMAGE_CREDITS);
