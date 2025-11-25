fetch("news.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("news").innerHTML = data;
  });
