document.addEventListener("DOMContentLoaded", () => {
  const imageElements = [
    document.getElementById("img0"),
    document.getElementById("img1"),
    document.getElementById("img2"),
    document.getElementById("img3")
  ];

  const linkElements = [
    document.getElementById("link0"),
    document.getElementById("link1"),
    document.getElementById("link2"),
    document.getElementById("link3")
  ];

  const bookImages = [
    {
      src: "book1.jpg",
      href: "database.html?search=Devine+Comedy#devine-comedy"
    },
    {
      src: "book2.jpg",
      href: "database.html?search=Dracula#dracula"
    },
    {
      src: "book3.jpg",
      href: "database.html?search=Beautiful+and+Damned#beautiful-damned"
    },
    {
      src: "book4.jpg",
      href: "database.html?search=Call+of+Cthulhu#call-of-cthulhu"
    },
    {
      src: "book5.jpg",
      href: "database.html?search=Three+Musketeers#three-musketeers"
    },
    {
      src: "book6.jpg",
      href: "database.html?search=Dune#dune-part-2"
    },
    {
      src: "book7.jpg",
      href: "database.html?search=Orient+Express#murder-orient"
    },
    {
      src: "book8.jpg",
      href: "database.html?search=Going+Postal#going-postal"
    }
  ];

  const replaceOrder = [0, 3, 2, 1];
  let currentStep = 0;
  let currentIndices = [0, 1, 2, 3];

  function updateNextImage() {
    const pos = replaceOrder[currentStep];

    let available = bookImages
      .map((book, i) => ({ ...book, i }))
      .filter(item => !currentIndices.includes(item.i));

    if (available.length === 0) {
      available = bookImages
        .map((book, i) => ({ ...book, i }))
        .filter(item => item.i !== currentIndices[pos]);
    }

    const random = available[Math.floor(Math.random() * available.length)];

    imageElements[pos].src = random.src;
    linkElements[pos].href = random.href;
    currentIndices[pos] = random.i;

    currentStep = (currentStep + 1) % 4;
  }

  // Первая загрузка — ставим первые 4
  for (let i = 0; i < 4; i++) {
    imageElements[i].src = bookImages[i].src;
    linkElements[i].href = bookImages[i].href;
    currentIndices[i] = i;
  }

  setInterval(updateNextImage, 15000);
});
