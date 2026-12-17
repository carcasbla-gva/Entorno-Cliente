$(document).ready(function () {
  $("#textoHover").hover(
  function () { $(this).addClass("textoGrande"); },
  function () { $(this).removeClass("textoGrande"); }
);
});
