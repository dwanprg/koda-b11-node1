const fs = require("node:fs");

const playlist = [
  {
    artist: "Tulus",
    songs: ["Monokrom", "Sepatu", "Bertaut", "Hati-Hati di Jalan", "Pamit"],
  },
  {
    artist: "Nuca",
    songs: [
      "Masa Ini, Nanti, dan Masa Indah Lainnya",
      "Aku Yang Salah",
      "Janji Kita",
      "Meriah Selamanya",
      "Jalan Keluar",
    ],
  },
  {
    artist: "Rizky Febian",
    songs: [
      "Alamak",
      "Cuek",
      "Cukup Tau",
      "Hingga Tua Bersama",
      "Penantian Berharga",
    ],
  },
];
function music() {
  let finish = 0;
  const totalMusic = playlist.reduce(
    (total, item) => total + item.songs.length,
    0,
  );
  playlist.forEach((items) => {
    items.songs.forEach((song) => {
      fs.writeFile(`${items.artist} - ${song}.mp3`, "", (err) => {
        if (err) {
          console.log("Error: ", err);
        }
        finish++;
        if (finish === totalMusic) {
          console.log(`${totalMusic} file musik berhasil dibuat.`);
        }
      });
    });
  });
}
music();
