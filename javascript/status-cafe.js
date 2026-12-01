// ORIGINAL SCRIPT BY STATUS.CAFE (modified bc i'm so cool and different)

fetch("https://status.cafe/users/lgplayer13/status.json")
  .then( r => r.json() )
  .then( r => {
    if (!r.content.length) {
      document.getElementById("statuscafe-content").innerHTML = "No status yet."
      return
    }
    document.getElementById("statuscafe-content").innerHTML = r.face + " " + r.content + ` <small>(${r.timeAgo})</small>`
  });