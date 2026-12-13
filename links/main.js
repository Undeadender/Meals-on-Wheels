

function showsec(secname) {
  var x = document.getElementById(secname + "-sec");
  var y = document.getElementById(secname + "-but");
  x.style.display = "block";
  y.style.display = "none";
}

function hidesec(secname) {
  var x = document.getElementById(secname + "-sec");
  var y = document.getElementById(secname + "-but");
  x.style.display = "none";
  y.style.display = "block";
}
