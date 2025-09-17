export interface Prayer {
  id: number;
  name: string;
  arabic: string;
  translation: string;
  meaning: string;
}

export const prayers: Prayer[] = [
  {
    id: 1,
    name: "Doa Sebelum Makan",
    arabic: "اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    translation: "Allahumma barik lana fima razaqtana wa qina 'adzab an-nar",
    meaning: "Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka."
  },
  {
    id: 2,
    name: "Doa Sesudah Makan",
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ",
    translation: "Alhamdulillahil ladzi ath'amana wa saqana wa ja'alana muslimin",
    meaning: "Segala puji bagi Allah yang telah memberi makan dan minum kepada kami serta menjadikan kami sebagai orang-orang muslim."
  },
  {
    id: 3,
    name: "Doa Sebelum Tidur",
    arabic: "اَللّٰهُمَّ بِاسْمِكَ اَمُوْتُ وَاَحْيَا",
    translation: "Allahumma bismika amutu wa ahya",
    meaning: "Ya Allah, dengan nama-Mu aku mati dan aku hidup."
  },
  {
    id: 4,
    name: "Doa Bangun Tidur",
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَحْيَانَا بَعْدَ مَا اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ",
    translation: "Alhamdulillahil ladzi ahyana ba'da ma amatana wa ilaihin nusyur",
    meaning: "Segala puji bagi Allah yang telah menghidupkan kami sesudah kami mati (tidur) dan kepada-Nya kami akan dibangkitkan."
  },
  {
    id: 5,
    name: "Doa Masuk Kamar Mandi",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَآئِثِ",
    translation: "Allahumma inni a'udzu bika minal khubutsi wal khaba'its",
    meaning: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan."
  },
  {
    id: 6,
    name: "Doa Keluar Kamar Mandi",
    arabic: "غُفْرَانَكَ اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَذْهَبَ عَنِّي الْاَذٰى وَعَافَانِيْ",
    translation: "Gufranaka alhamdulillahil ladzi adzhaba 'annil adza wa 'afani",
    meaning: "Aku mohon ampunan-Mu. Segala puji bagi Allah yang telah membuang gangguan dariku dan telah memberiku kesehatan."
  },
  {
    id: 7,
    name: "Doa Sebelum Belajar",
    arabic: "رَبِّ اشْرَحْ لِيْ صَدْرِيْ وَيَسِّرْ لِيْ اَمْرِيْ وَاحْلُلْ عُقْدَةً مِّنْ لِّسَانِيْ يَفْقَهُوْا قَوْلِيْ",
    translation: "Rabbisyrah li shadri wa yassir li amri wahlul 'uqdatan min lisani yafqahu qauli",
    meaning: "Ya Tuhanku, lapangkanlah dadaku, dan mudahkanlah urusanku, dan lepaskanlah kekakuan dari lidahku, supaya mereka mengerti perkataanku."
  },
  {
    id: 8,
    name: "Doa Sesudah Belajar",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَسْتَوْدِعُكَ مَا قَرَأْتُ وَمَا حَفِظْتُ وَمَا تَعَلَّمْتُ فَرُدَّهُ اِلَيَّ عِنْدَ حَاجَتِيْ اِلَيْهِ اِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
    translation: "Allahumma inni astaudi'uka ma qara'tu wa ma hafiztu wa ma ta'allamtu faruddahu ilayya 'inda hajati ilaihi innaka 'ala kulli syai'in qadir",
    meaning: "Ya Allah, sesungguhnya aku menitipkan kepada Engkau ilmu yang telah aku baca, aku hafal, dan aku pelajari. Maka kembalikanlah kepadaku disaat aku membutuhkannya. Sesungguhnya Engkau Maha Kuasa atas segala sesuatu."
  },
  {
    id: 9,
    name: "Doa Ketika Turun Hujan",
    arabic: "اَللّٰهُمَّ صَيِّبًا نَافِعًا",
    translation: "Allahumma shayyiban nafi'an",
    meaning: "Ya Allah, jadikanlah hujan yang bermanfaat."
  },
  {
    id: 10,
    name: "Doa Setelah Hujan",
    arabic: "مُطِرْنَا بِفَضْلِ اللّٰهِ وَرَحْمَتِهِ",
    translation: "Mutirnaa bifadhlillahi wa rahmatihi",
    meaning: "Kami diberi hujan berkat karunia Allah dan rahmat-Nya."
  },
  {
    id: 11,
    name: "Doa Masuk Masjid",
    arabic: "اَللّٰهُمَّ افْتَحْ لِيْ اَبْوَابَ رَحْمَتِكَ",
    translation: "Allahummaftah li abwaba rahmatika",
    meaning: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu."
  },
  {
    id: 12,
    name: "Doa Keluar Masjid",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَسْاَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ",
    translation: "Allahumma inni as'aluka min fadhlika wa rahmatika",
    meaning: "Ya Allah, sesungguhnya aku mohon kepada-Mu sebagian dari karunia dan rahmat-Mu."
  },
  {
    id: 13,
    name: "Doa Naik Kendaraan",
    arabic: "سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِيْنَ وَاِنَّا اِلٰى رَبِّنَا لَمُنْقَلِبُوْنَ",
    translation: "Subhanal ladzi sakhkhara lana hadza wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun",
    meaning: "Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami."
  },
  {
    id: 14,
    name: "Doa Bepergian",
    arabic: "اَللّٰهُمَّ اِنَّا نَسْاَلُكَ فِيْ سَفَرِنَا هٰذَا الْبِرَّ وَالتَّقْوٰى وَمِنَ الْعَمَلِ مَا تَرْضٰى",
    translation: "Allahumma inna nas'aluka fi safarina hadza al-birra wat-taqwa wa minal 'amali ma tardha",
    meaning: "Ya Allah, sesungguhnya kami mohon kepada-Mu dalam perjalanan kami ini kebaikan dan takwa, serta amal perbuatan yang Engkau ridhai."
  },
  {
    id: 15,
    name: "Doa Ketika Sakit",
    arabic: "اَللّٰهُمَّ اَذْهِبِ الْبَاْسَ رَبَّ النَّاسِ وَاشْفِ اَنْتَ الشَّافِيْ لَا شِفَاءَ اِلَّا شِفَاؤُكَ شِفَاءً لَّا يُغَادِرُ سَقَمًا",
    translation: "Allahummadz-hibil ba'sa rabban-nasi wasyfii antasy-syafii laa syifaa'a illa syifaa'uka syifaa'an laa yughaadiru saqaman",
    meaning: "Ya Allah, hilangkanlah penyakit ini, wahai Tuhan manusia. Sembuhkanlah, Engkau Maha Penyembuh. Tiada kesembuhan kecuali kesembuhan dari-Mu, kesembuhan yang tidak meninggalkan penyakit."
  },
  {
    id: 16,
    name: "Doa Menjenguk Orang Sakit",
    arabic: "لَا بَاْسَ طَهُوْرٌ اِنْ شَآءَ اللّٰهُ",
    translation: "Laa ba'sa thahuurun insyaa Allah",
    meaning: "Tidak apa-apa, mudah-mudahan menjadi penyuci dosa, insya Allah."
  },
  {
    id: 17,
    name: "Doa Ketika Mendapat Musibah",
    arabic: "اِنَّا لِلّٰهِ وَاِنَّآ اِلَيْهِ رَاجِعُوْنَ اَللّٰهُمَّ اْجُرْنِيْ فِيْ مُصِيْبَتِيْ وَاَخْلِفْ لِيْ خَيْرًا مِّنْهَا",
    translation: "Inna lillahi wa inna ilaihi raji'un. Allahummajurni fi mushiibatii wa akhlif lii khairan minha",
    meaning: "Sesungguhnya kami milik Allah dan kepada-Nya kami kembali. Ya Allah, berilah aku pahala dalam musibah yang menimpaku dan gantilah dengan yang lebih baik."
  }
];