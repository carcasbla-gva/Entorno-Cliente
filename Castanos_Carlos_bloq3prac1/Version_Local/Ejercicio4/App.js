$(document).ready(function () {
  $("#chkSumar").on("change", function () {
    if ($(this).prop("checked")) {
      let firstNumber = parseFloat($("#numero1").val()) || 0;
      let secondNumber = parseFloat($("#numero2").val()) || 0;
      $("#resultado").html('<input type="text" id="suma" aria-label="Resultado de la suma">');
      $("#suma").val(firstNumber + secondNumber);
    } else {
      $("#resultado").empty();
    }
  });
});
