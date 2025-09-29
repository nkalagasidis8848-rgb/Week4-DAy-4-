    var fileNames = [
      "partner-bustour.png",
      "partner-cabinrental.png",
      "partner-campingadv.png",
      "partner-collegetours.png",
      "partner-rentalbike.png",
      "partner-tourgroup.png"
    ];

    var altText = [
      "Partner Bus Tours",
      "Partner Cabin Rentals",
      "Partner Camping Adventures",
      "Partner College Tours",
      "Partner Bike Rentals",
      "Partner Tour Groups"
    ];

    var imageList = [];
    var openList = "<li class='partner'>";
    var closeList = "</li>";
    var image;

    for (var i = 0; i < fileNames.length; i++) {
      image = openList + "<img src='" + fileNames[i] + "' alt='" + altText[i] + "'>" + closeList;
      imageList.push(image);
    }

    document.getElementById("partners-list").innerHTML = imageList.join("");