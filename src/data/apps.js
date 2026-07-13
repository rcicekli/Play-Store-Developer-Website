import { FaInstagram,FaYoutube,FaSpotify,FaTiktok,FaSnapchatSquare,FaWhatsapp   } from "react-icons/fa";
import { RiNetflixFill,RiGeminiFill  } from "react-icons/ri";
import { FaSquareXTwitter } from "react-icons/fa6";
import { BsOpenai } from "react-icons/bs";
import ss1 from "../assets/screenshots/screenshot1.jpg";
import ss2 from "../assets/screenshots/screenshot2.jpg";
import ss3 from "../assets/screenshots/screenshot3.jpg";

const apps = [
  {
    id: 1,

    size: "hero",

    title: "Instagram",

    shortTitle: "Instagram",

    description: "Fotoğraflarını paylaş, keşfet ve dünyayla bağlantı kur.",

    longDescription:
      "Instagram, fotoğraf ve videolarını paylaşabileceğin, yeni insanları keşfedebileceğin ve arkadaşlarınla bağlantıda kalabileceğin popüler bir sosyal medya platformudur. Hikayeler, Reels ve mesajlaşma özellikleriyle daha eğlenceli bir deneyim sunar.",

    image: "/images/InstagramMain.jpg",

    icon: FaInstagram,

    playStore:
      "https://play.google.com/store/apps/details?id=com.instagram.android",

    features: [
      "Fotoğraf ve Video Paylaşımı",
      "Hikayeler",
      "Reels Videoları",
      "Direkt Mesajlaşma",
      "Yeni İnsanları Keşfetme",
    ],
    

    screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},

 {
    id: 2,

    size: "small",

    title: "YouTube",

    shortTitle: "YouTube",

    description: "Videolar izle, keşfet ve içerik üreticilerini takip et.",

    longDescription:
      "YouTube, milyonlarca video arasından istediğini keşfedebileceğin, favori içerik üreticilerini takip edebileceğin ve kendi içeriklerini paylaşabileceğin dünyanın en popüler video platformlarından biridir.",

    image: "/images/YoutubeMain.jpg",

    icon: FaYoutube,

    playStore:
      "https://play.google.com/store/apps/details?id=com.google.android.youtube",

    features: [
      "Milyonlarca Video",
      "Abonelikler",
      "Canlı Yayınlar",
      "Oynatma Listeleri",
      "Video Paylaşımı",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},

  {
    id: 3,

    size: "hero",

    title: "Spotify",

    shortTitle: "Spotify",

    description: "Milyonlarca şarkıyı keşfet ve müzik dinle.",

    longDescription:
      "Spotify, milyonlarca şarkı, podcast ve çalma listesine erişebileceğin popüler bir müzik platformudur. Favori sanatçılarını takip et, kendi listelerini oluştur ve müzik deneyimini kişiselleştir.",

    image: "/images/SpotifyMain.jpg",

    icon: FaSpotify,

    playStore:
      "https://play.google.com/store/apps/details?id=com.spotify.music",

    features: [
      "Milyonlarca Şarkı",
      "Kişisel Çalma Listeleri",
      "Podcast Desteği",
      "Çevrimdışı Dinleme",
      "Müzik Keşfi",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},

  {
    id: 4,

    size: "hero",

    title: "Netflix",

    shortTitle: "Netflix",

    description: "Film ve dizileri keşfet, istediğin zaman izle.",

    longDescription:
      "Netflix, binlerce film, dizi, belgesel ve özel içeriğe erişebileceğin popüler bir dijital yayın platformudur. Kişisel önerilerle yeni içerikler keşfet, favorilerini kaydet ve istediğin yerde izleme deneyiminin tadını çıkar.",

    image: "/images/NetflixMain.jpg",

    icon: RiNetflixFill,

    playStore:
      "https://play.google.com/store/apps/details?id=com.netflix.mediaclient",

    features: [
      "Binlerce Film ve Dizi",
      "Kişisel Öneriler",
      "Çevrimdışı İzleme",
      "Favori Listesi",
      "HD Yayın Kalitesi",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},

  {
    id: 5,

    size: "small",

    title: "X",

    shortTitle: "X",

    description: "Dünyadan haberleri takip et ve paylaşım yap.",

    longDescription:
      "X, güncel haberleri, düşünceleri ve içerikleri takip edebileceğin sosyal medya platformudur. Gönderiler paylaş, gündemleri keşfet, diğer kullanıcılarla etkileşim kur ve topluluklara katıl.",

    image: "/images/XMain.jpg",

    icon: FaSquareXTwitter,

    playStore:
      "https://play.google.com/store/apps/details?id=com.twitter.android",

    features: [
      "Gönderi Paylaşımı",
      "Gündemleri Keşfet",
      "Topluluklar",
      "Canlı Etkileşim",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},

 {
    id: 6,

    size: "small",

    title: "TikTok",

    shortTitle: "TikTok",

    description: "Kısa videolar keşfet, izle ve paylaş.",

    longDescription:
      "TikTok, eğlenceli kısa videolar oluşturabileceğin, keşfedebileceğin ve dünya çapındaki içerik üreticileriyle etkileşim kurabileceğin popüler bir sosyal medya platformudur.",

    image: "/images/TiktokMain.jpg",

    icon: FaTiktok,

    playStore:
      "https://play.google.com/store/apps/details?id=com.zhiliaoapp.musically",

    features: [
      "Kısa Video Paylaşımı",
      "Video Düzenleme",
      "Trendleri Keşfet",
      "Canlı Yayınlar",
      "İçerik Üreticileri",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},
 {
    id: 7,

    size: "hero",

    title: "Snapchat",

    shortTitle: "Snap",

    description: "Anlık fotoğraf ve videolar paylaş.",

    longDescription:
      "Snapchat, arkadaşlarınla anlık fotoğraf ve videolar paylaşabileceğin, eğlenceli filtreler ve efektlerle içeriklerini kişiselleştirebileceğin sosyal medya platformudur.",

    image: "/images/SnapchatMain.jpg",

    icon: FaSnapchatSquare,

    playStore:
      "https://play.google.com/store/apps/details?id=com.snapchat.android",

    features: [
      "Anlık Mesajlaşma",
      "Fotoğraf ve Video Paylaşımı",
      "Eğlenceli Filtreler",
      "Hikayeler",
      "Keşfet Bölümü",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},
 {
    id: 8,

    size: "small",

    title: "WhatsApp",

    shortTitle: "WhatsApp",

    description: "Mesajlaş, ara ve bağlantıda kal.",

    longDescription:
      "WhatsApp, arkadaşların ve ailenle ücretsiz mesajlaşabileceğin, sesli ve görüntülü aramalar yapabileceğin güvenli bir iletişim uygulamasıdır.",

    image: "/images/WhatsappMain.jpg",

    icon: FaWhatsapp ,

    playStore:
      "https://play.google.com/store/apps/details?id=com.whatsapp",

    features: [
      "Anlık Mesajlaşma",
      "Sesli ve Görüntülü Arama",
      "Dosya Paylaşımı",
      "Grup Sohbetleri",
      "Durum Paylaşımları",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},
 {
    id: 9,

    size: "hero",

    title: "ChatGPT",

    shortTitle: "ChatGPT",

    description: "Yapay zeka ile sohbet et ve üret.",

    longDescription:
      "ChatGPT, sorularını yanıtlayan, fikirler üreten, yazı yazmana yardımcı olan ve birçok konuda destek sağlayan gelişmiş bir yapay zeka asistanıdır.",

    image: "/images/ChatgptMain.jpg",

    icon: BsOpenai ,

    playStore:
      "https://play.google.com/store/apps/details?id=com.openai.chatgpt",

    features: [
      "Yapay Zeka Sohbeti",
      "Metin Oluşturma",
      "Kod Desteği",
      "Görsel Analiz",
      "Kişisel Asistan",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},
  {
    id: 10,

    size: "small",

    title: "Gemini",

    shortTitle: "Gemini",

    description: "Yapay zeka ile keşfet, öğren ve üret.",

    longDescription:
      "Gemini, sorularına yanıt veren, fikirler geliştiren, içerik oluşturmana yardımcı olan ve günlük işlerinde destek sağlayan gelişmiş bir yapay zeka asistanıdır.",

    image: "/images/GeminiMain.jpg",

    icon: RiGeminiFill ,

    playStore:
      "https://play.google.com/store/apps/details?id=com.google.android.apps.bard",

    features: [
      "Yapay Zeka Asistanı",
      "Metin Oluşturma",
      "Bilgi Keşfi",
      "Görsel Analiz",
      "Akıllı Öneriler",
    ],
      screenshots: [
      ss1,
      ss2,
      ss3,
    ]
},
];

export default apps;
