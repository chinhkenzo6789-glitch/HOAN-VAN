/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Hoàng Hoan",
  brideName: " Hà Vân",

  weddingDate: "11/21/2025  17:00:00",
  location: "Thứ 6, Tại Nhà Hàng Nhưởng Chinh",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://www.google.com/maps/place/Nh%C3%A0+H%C3%A0ng+Nh%C6%B0%E1%BB%9Fng+Chinh/@22.2269611,104.4833941,299m/data=!3m1!1e3!4m14!1m7!3m6!1s0x36ccc4b7dddcbba3:0xa92e545d126a192b!2zTmjDoCBIw6BuZyBOaMaw4bufbmcgQ2hpbmg!8m2!3d22.2271271!4d104.4824106!16s%2Fg%2F11bbrlz86x!3m5!1s0x36ccc4b7dddcbba3:0xa92e545d126a192b!8m2!3d22.2271271!4d104.4824106!16s%2Fg%2F11bbrlz86x!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1302.0414946886444!2d104.4833941!3d22.2269611!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x36ccc4b7dddcbba3%3A0xa92e545d126a192b!2zTmjDoCBIw6BuZyBOaMaw4bufbmcgQ2hpbmg!5e1!3m2!1svi!2s!4v1761663593628!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/OptApNnt7KY",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Hoàng Hoan",
      parents: "Bố: Hoàng Chí Hướng <br>-",
      address: "Tổ 7, Xã Bảo Yên, Lào Cai (tổ 7 TT.Phố Ràng, Bảo Yên Lào cai cũ)"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hà Vân ",
      parents: "Bố: Nguyễn Văn Sánh<br>Mẹ: Nguyễn Thị Vinh",
      address: "T.Bái Thượng, X.Gia Phúc, TP.Hải Phòng (T.Bái Thượng,X.Toàn Thắng, H.Gia Lộc, T.Hải Dương cũ)"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "HOANG VAN HOAN ", info: "Chân thành cảm ơn !"}
  ],
};
