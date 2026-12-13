// jQuery features for the home page
$(function () {
  // Feature: show/hide topic notes
  $(".toggle-notes").on("click", function () {
    $(this).siblings(".notes").slideToggle(200);
  });
  // Feature: try-one-question demo
  $(".demo-opt").on("click", function () {
    var ok = $(this).data("ok") === 1;
    $(".demo-opt").prop("disabled", true);
    $(this).addClass(ok ? "correct" : "wrong");
    $(".demo-opt[data-ok='1']").addClass("correct");
    $("#demo-fb").text(
      ok
        ? "Correct! The <a> tag creates a link."
        : "Not quite. The <a> tag creates a link.",
    );
  });
});
