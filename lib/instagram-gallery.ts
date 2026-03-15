export interface GalleryImage {
  alt: string;
  src: string;
  placeholder?: string;
  ratio: number;
  caption: string;
  href?: string;
}

export const COMP_KHOPCHA_PROFILE_URL = "https://www.instagram.com/comp_khopcha/";

// Gallery with batch photos from the final semester
export const compKhopchaImages: GalleryImage[] = [
  {
    alt: "Batch memory 1",
    src: "/images/batch_01.jpg",
    ratio: 1,
    caption: "memories with the squad",
  },
  {
    alt: "Batch memory 2",
    src: "/images/batch_02.jpg",
    ratio: 1,
    caption: "final semester vibes",
  },
  {
    alt: "Batch memory 3",
    src: "/images/batch_03.jpg",
    ratio: 1,
    caption: "moments we'll cherish",
  },
  {
    alt: "Batch memory 4",
    src: "/images/batch_04.jpg",
    ratio: 1,
    caption: "together one last time",
  },
  {
    alt: "Batch memory 5",
    src: "/images/batch_05.jpg",
    ratio: 1,
    caption: "laughter and more laughter",
  },
  {
    alt: "Batch memory 6",
    src: "/images/batch_06.jpg",
    ratio: 1,
    caption: "the golden days",
  },
  {
    alt: "Batch memory 7",
    src: "/images/batch_07.jpg",
    ratio: 1,
    caption: "friendship frozen in time",
  },
  {
    alt: "Batch memory 8",
    src: "/images/batch_08.jpg",
    ratio: 1,
    caption: "making memories last",
  },
  {
    alt: "Batch memory 9",
    src: "/images/batch_09.jpg",
    ratio: 1,
    caption: "batch 2022–2026",
  },
  {
    alt: "Batch memory 10",
    src: "/images/batch_10.jpg",
    ratio: 1,
    caption: "the last days",
  },
];
