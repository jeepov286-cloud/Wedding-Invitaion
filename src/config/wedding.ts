export interface ScheduleItem {
  timeKh: string;
  timeEn: string;
  titleKh: string;
  titleEn: string;
  descriptionKh: string;
  icon: "procession" | "rings" | "blessing" | "dinner";
}

export interface WishItem {
  id: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
}

export const WEDDING_CONFIG = {
  couple: {
    groomKh: "រដ្ធ ណារាក់",
    groomEn: "Roth Narak",
    brideKh: "សាត លីសា",
    brideEn: "Sat Lisa",
    groomShort: "ណារាក់",
    brideShort: "លីសា",
    monogram: "N & L",
    // Editable parents placeholders — update with real names anytime
    groomParentsKh: "លោក [ឈ្មោះឪពុកកូនកំលោះ] និង លោកស្រី [ឈ្មោះម្តាយកូនកំលោះ]",
    brideParentsKh: "លោក [ឈ្មោះឪពុកកូនក្រមុំ] និង លោកស្រី [ឈ្មោះម្តាយកូនក្រមុំ]",
  },
  date: {
    displayKh: "ថ្ងៃសៅរ៍ ទី០២ ខែមករា ឆ្នាំ២០២៧",
    shortKh: "០២ • ០១ • ២០២៧",
    displayEn: "Saturday, January 2, 2027",
    shortEn: "02 . 01 . 2027",
    isoTarget: "2027-01-02T07:00:00+07:00",
  },
  song: {
    titleKh: "ថ្ងៃនេះជាថ្ងៃមង្គលយើង",
    titleEn: "Today Is Our Wedding Day",
    // Place your own licensed MP3 at: public/music/wedding-song.mp3
    // If no MP3 is present yet, the player gracefully plays a gentle Khmer-inspired pentatonic chime melody.
    src: "/music/wedding-song.mp3",
  },
  venue: {
    nameKh: "សាលមង្គលការ / គេហដ្ឋានកូនក្រមុំ",
    nameEn: "Wedding Reception Venue (Editable)",
    addressKh: "រាជធានីភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា",
    addressEn: "Phnom Penh, Kingdom of Cambodia",
    mapsUrl: "https://maps.google.com/?q=Phnom+Penh,Cambodia",
  },
  blessing: {
    titleKh: "សិរីសួស្តីអាពាហ៍ពិពាហ៍",
    subtitleKh: "សេចក្តីគោរពអញ្ជើញ",
    messageKh:
      "យើងខ្ញុំសូមគោរពអញ្ជើញ លោក លោកស្រី អ្នកនាង កញ្ញា និងមិត្តភក្តិទាំងអស់ដែលនៅឆ្ងាយ ឬជិត អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តី ជូនដល់គូស្វាមីភរិយាថ្មី។",
    messageEn:
      "With love and joy, we invite our cherished family and friends near and far to celebrate our union and bless the beginning of our forever.",
  },
  schedule: [
    {
      timeKh: "ម៉ោង ០៦:៣០ ព្រឹក",
      timeEn: "6:30 AM",
      titleKh: "ពិធីហែជំនូន",
      titleEn: "Groom's Procession (Hai Chamnoun)",
      descriptionKh: "ពិធីដង្ហែជំនូនប្រពៃណីខ្មែរចូលរោងជ័យ។",
      icon: "procession",
    },
    {
      timeKh: "ម៉ោង ០៨:៣០ ព្រឹក",
      timeEn: "8:30 AM",
      titleKh: "ពិធីបំពាក់ចិញ្ចៀន និងកាត់សក់",
      titleEn: "Ring Exchange & Hair Cutting Ceremony",
      descriptionKh: "ពិធីកាត់សក់បង្កក់សិរី ជូនពរគូស្វាមីភរិយាថ្មី។",
      icon: "rings",
    },
    {
      timeKh: "ម៉ោង ១០:៣០ ព្រឹក",
      timeEn: "10:30 AM",
      titleKh: "ពិធីសំពះផ្ទឹម និងចងដៃ",
      titleEn: "Knot-Tying Blessing (Chong Dai)",
      descriptionKh: "ចាស់ទុំប្រសិទ្ធពរជ័យ និងចងអំបោះក្រហមប្រសិទ្ធពរ។",
      icon: "blessing",
    },
    {
      timeKh: "ម៉ោង ០៥:៣០ ល្ងាច",
      timeEn: "5:30 PM",
      titleKh: "ពិធីពិសាភោជនាហារ",
      titleEn: "Wedding Reception Dinner",
      descriptionKh: "ទទួលទានភោជនាហារ និងរាំលេងកម្សាន្តរួមគ្នា។",
      icon: "dinner",
    },
  ] satisfies ScheduleItem[],
  gallery: [
    {
      src: "/images/couple-hero.jpg",
      captionKh: "រដ្ធ ណារាក់ & សាត លីសា",
      captionEn: "Royal Pink & Gold Portrait",
      aspect: "portrait" as const,
    },
    {
      src: "/images/lotus-sanctuary.jpg",
      captionKh: "ក្លោងទ្វារផ្កាឈូកសិរីមង្គល",
      captionEn: "Lotus Blossom Sanctuary",
      aspect: "portrait" as const,
    },
  ],
  initialWishes: [
    {
      id: "seed-1",
      name: "មិត្តភក្តិពីក្រៅប្រទេស",
      relation: "Friend Abroad",
      message: "សូមជូនពរ ណារាក់ និង លីសា ស្រឡាញ់គ្នាដល់ចាស់កោងខ្នង សុខភាពល្អ និងមានសុភមង្គលជារៀងរហូត! 💕",
      createdAt: "2026-12-19",
    },
    {
      id: "seed-2",
      name: "គ្រួសារ និងញាតិមិត្ត",
      relation: "Family",
      message: "អបអរសាទរថ្ងៃមង្គលការ! សូមឱ្យមានសិរីសួស្តី ជ័យមង្គល និងសំណាងល្អគ្រប់ប្រការ។ 🌸✨",
      createdAt: "2026-12-19",
    },
  ] satisfies WishItem[],
};
