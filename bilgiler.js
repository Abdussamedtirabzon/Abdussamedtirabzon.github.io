/* Sitedeki tüm kişisel bilgiler burada. */
const GONULLU = [
  "Kariyer Pusulan (aktif): gönüllü geliştirici",
  "GDG Hatay (aktif): organizasyon ve sponsorluk ekibi",
  "YUSİBER (eski): etkinlik ve CTF organizasyonu"
];
const BEN = {
  gonullu: GONULLU,
  adSoyad: "Muhammed Abdussamed Tırabzon",
  slogan: "Siber güvenlikle uğraşıyorum. Şu sıralar web güvenliği ve AI red team çalışıyorum.",
  foto: "assets/ben.jpg",
  hakkimda: [
    "Yalova Üniversitesi Bilgisayar Programcılığı öğrencisiyim. Derslerim bitti, zorunlu staj aşamasındayım.",
    "Docker ve Kubernetes güvenliğiyle başladım, biraz SOC tarafına baktım, şimdi web güvenliği ve AI red team üzerine yoğunlaşıyorum.",
    "Fedora KDE kullanıyorum, Linux ve açık kaynağı seviyorum.",
    "Bir de ESP32'ye modül bağlayıp küçük gömülü sistem projeleri yapıyorum."
  ],
  deneyim: [
    ...GONULLU,
    "Siber Vatan Programı",
    "Mustafa Akgül Özgür Yazılım Yaz Kampı: GNU/Linux sistem yönetimi",
    "RACONF26: Kubernetes ve Docker güvenliği",
    "Pure7 / Defensium: Blue Team atölyesi"
  ],
  yetenekler: {
    "Sistem": ["Linux", "Bash", "Windows", "VirtualBox"],
    "Güvenlik": ["Web güvenliği temelleri", "Nmap", "Ağ", "Log analizi"],
    "Konteyner": ["Docker", "Kubernetes (temel)"],
    "Gömülü": ["ESP32", "Modül bağlantıları"],
    "Kod": ["Python", "C++", "C#", "PHP", "SQL", "HTML/CSS", "Git"],
    "Pratik": ["PortSwigger Academy", "Hack The Box", "TryHackMe"]
  },
  projeler: [
    { ad: "Siber Arşiv (Writeups)", dil: "Canlı site", aciklama: "CTF ve lab çözümlerim.", link: "https://writeups.nexovalis.tech" },
    { ad: "Dantel Pano", dil: "QML", aciklama: "KDE Plasma 6 için tutup çekilebilen dantel süsü ve pano kartları. Deneysel.", link: "https://github.com/Abdussamedtirabzon/dantel-pano" },
    { ad: "byedpi-turkey-fedora", dil: "Shell, fork", aciklama: "Fedora düzeltmesi: yeniden başlatma ve ağ değişiminde internet kesilmesini giderdim.", link: "https://github.com/Abdussamedtirabzon/byedpi-turkey-fedora" },
    { ad: "Siber Akademi", dil: "PHP", aciklama: "Siber güvenlik eğitimlerini interaktif sunan web eğitim platformu.", link: "https://github.com/Abdussamedtirabzon/Siber_Akademi" },
    { ad: "IT Yönetim Sistemi", dil: "C#", aciklama: "BT varlıklarını yönetmek için CyberAsset API’si.", link: "https://github.com/Abdussamedtirabzon/ITyonetimSistemi" },
    { ad: "YouTube Downloader", dil: "Python", aciklama: "Video indirici. Yapay zekâ yardımıyla yazdım.", link: "https://github.com/Abdussamedtirabzon/Youtube_Downloader" },
    { ad: "Bayrak Tahmin Oyunu", dil: "Flutter", aciklama: "Bayraktan ülke tahmin etme oyunu.", link: "https://github.com/Abdussamedtirabzon/bayrak-tahmin-oyunu" },
    { ad: "Ramazan Pro", dil: "HTML", aciklama: "Tek sayfalık Ramazan şablonu.", link: "https://github.com/Abdussamedtirabzon/ramazan_sablon" }
  ],
  epostalar: { "Gmail": "=02bj5CbpFWbnBUMu9meiFmcpRHZl1WYzNXdkJWY", "Proton Mail": "t92YuwWah1mbvR3byBHQu9meiFmcpRHZl1WYzNXdkJWY" },
  baglantilar: {
    "X": "https://x.com/abdussamed_6i1",
    "GitHub": "https://github.com/Abdussamedtirabzon",
    "Web sitem": "https://nexovalis.tech",
    "Medium": "https://medium.com/@Abdussamedtirabzon",
    "LinkedIn": "https://www.linkedin.com/in/muhammed-abdussamed-t-7392b4335",
    "Instagram": "https://instagram.com/_abdussamed_tirabzon_"
  },
  oyun: {
    "Discord": "nexovalis",
    "Fluxer": "nexovalis#0594",
    "Steam": "https://steamcommunity.com/profiles/76561199803408246/",
    "Epic Games": "https://store.epicgames.com/u/5bd60855b3a644dd93766d277e1d6274"
  }
};
