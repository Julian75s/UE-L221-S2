$(document).ready(function () {

    // Apparition de la bannière
    $(".banniere-sortie").delay(1000).slideDown(600);

    // Mode sombre / mode clair
    $("#boutonTheme").on("click", function () {
        $("body").toggleClass("mode-sombre");

        const modeSombre = $("body").hasClass("mode-sombre");

        $(this).attr("aria-pressed", String(modeSombre));
        $(this).text(modeSombre ? "☀️" : "🌙");
    });

});