$(document).ready(function() {
    for (let i = 2;i <= $(".contact li > a").length;i++) {
        $(`.contact li:nth-child(${i + 1}) > a`).click(function() {
            $(`.contact li:nth-child(${i + 1}) > iframe`).slideToggle()
            $(`.contact li:nth-child(${i + 1}) i`).toggleClass("fa-caret-right")
            $(`.contact li:nth-child(${i + 1}) i`).toggleClass("fa-caret-down")
        })
    }

    $(".smedia").hide()
    $(window).scroll(function() {
        if ($(this).scrollTop() >= 400) {
            $(".smedia").show("500")
        }
        else {
            $(".smedia").hide()
        }
    })
});