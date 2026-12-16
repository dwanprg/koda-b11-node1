const fs = require("node:fs/promises");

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
  Promise.all(
    playlist.flatMap((items) =>
      items.songs.map((song) =>
        fs.writeFile(`${items.artist} - ${song}.mp3`, ""),
      ),
    ),
  )
    .then((results) => {
      console.log(`${results.length} file musik berhasil dibuat.`);
    })
    .catch((err) => {
      console.log("Error: ", err);
    });
}

music();
