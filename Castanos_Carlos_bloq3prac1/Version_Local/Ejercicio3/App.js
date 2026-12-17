$(document).ready(function () {
  $("input[name='color']").on("change", function () {
    $("#parrafoColor").css("background-color", $(this).val());
  });
});
