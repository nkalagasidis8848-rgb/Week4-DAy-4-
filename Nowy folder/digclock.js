function currentTime() {
      var d   = new Date();
      var hr  = d.getHours();
      var min = d.getMinutes();
      var sec = d.getSeconds();
      var ampm;

      if (sec < 10) sec = "0" + sec;
      if (min < 10) min = "0" + min;

      if (hr == 12) {
        ampm = "PM";
      } else if (hr > 12) {
        hr -= 12;
        ampm = "PM";
      } else {
        ampm = "AM";
      }
      if (hr === 0) hr = 12;

      var utchr = d.getUTCHours();
      var timeDiff = utchr - d.getHours();
      var adjTimeDiff = Math.abs(timeDiff);

      var timeZone = "";
      switch (adjTimeDiff) {
        case 8: case 7: timeZone = "PT"; break;
        case 6: case 5: timeZone = "CT"; break;
        case 5: case 4: timeZone = "ET"; break;
        default: timeZone = "GMT";
      }

      var timeText = hr + ":" + min + ":" + sec + " " + ampm + " " + timeZone;
      document.getElementById("clock").innerText = timeText;
    }
    setInterval(currentTime, 1000);
    currentTime();