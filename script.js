// ============================================================
// ADD YOUR VIDEOS HERE (this is the only part you need to edit)
//
// id:    the YouTube video ID, the part after v= in the link
//        (https://www.youtube.com/watch?v=ABC123xyz  ->  ABC123xyz)
//        For a Short: https://www.youtube.com/shorts/ABC123xyz -> ABC123xyz
// type:  "short" for vertical (Reels/Shorts), "wide" for normal videos
// title / note: what viewers read under the video
//
// Leave "PASTE_VIDEO_ID_HERE" in any slot you haven't filled yet.
// ============================================================
const VIDEOS = [
  { id: "ZsGd6ubFqGE", type: "short", title: "Short 1", note: "Edited in DaVinci Resolve." },
  { id: "nUm25jXBuXo", type: "short", title: "Short 2", note: "Edited in DaVinci Resolve." },
  { id: "V6fi9xOT9eY", type: "short", title: "Short 3", note: "Edited in DaVinci Resolve." },
  { id: "y2qmI5MoAYs", type: "short", title: "Short 4", note: "Edited in DaVinci Resolve." },
  { id: "LtFQQv-Jm1g", type: "short", title: "Short 5", note: "Edited in DaVinci Resolve." },
  { id: "EI5Z9bKtC8U", type: "short", title: "Short 6", note: "Edited in DaVinci Resolve." }
];

function frameHTML(v) {
  const ready = v.id && v.id !== "PASTE_VIDEO_ID_HERE";
  const inner = ready
    ? '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) +
      '" title="' + v.title.replace(/"/g, "&quot;") + '" loading="lazy" allowfullscreen ' +
      'allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"></iframe>'
    : '<div class="empty">Video coming soon</div>';
  return '<div class="frame ' + v.type + '">' + inner + '</div>';
}

const grid = document.getElementById("videoGrid");
VIDEOS.forEach(function (v) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = frameHTML(v) + "<h3></h3><p></p>";
  card.querySelector("h3").textContent = v.title;
  card.querySelector("p").textContent = v.note;
  grid.appendChild(card);
});

// Featured video at the top of the page = first video in the list
const hero = document.getElementById("heroVideo");
if (VIDEOS.length) { hero.innerHTML = frameHTML(VIDEOS[0]); }
