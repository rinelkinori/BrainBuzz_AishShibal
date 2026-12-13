// Contact form validation (jQuery)
$(function () {
  var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  $("#message").on("input", function () {
    $("#count").text(this.value.length);
  });
  $("#cform").on("submit", function (e) {
    e.preventDefault();
    var name = $("#fullname").val().trim(),
      mail = $("#email").val().trim(),
      msg = $("#message").val().trim();
    var checks = [
      [$("#fullname"), name.length >= 2],
      [$("#email"), mailOk.test(mail)],
      [$("#message"), msg.length >= 10],
    ];
    var good = true;
    checks.forEach(function (c) {
      c[0].toggleClass("is-invalid", !c[1]);
      if (!c[1]) good = false;
    });
    if (!good) {
      $(".is-invalid").first().focus();
      return;
    }
    $("#who").text(name);
    new bootstrap.Modal("#okModal").show();
    this.reset();
    $("#count").text(0);
  });
});
