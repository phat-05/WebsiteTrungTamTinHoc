$(document).ready(function() {
    $("#top").hide()
    $(window).scroll(function() {
        if ($(this).scrollTop() >= 200) {
            $("#top").show("slow")
            $("nav").addClass("fixed")
            let pg = 100 * ($(this).scrollTop() / ($(document).height() - $(window).height()))
            if (pg >= 50) {
                $("#top").css("background",`linear-gradient(to top, #2ba296 ${pg}%, transparent ${100-pg}%)`)
            }
            else {
                $("#top").css("background",`linear-gradient(to bottom, transparent ${100-pg}%, #2ba296 ${pg}%)`)
            }
            
        }
        else {
            $("#top").hide("show")
            $("nav").removeClass("fixed")
        }
    })

    $("#top").click(function() {
        $("html, body").animate({
            scrollTop: 0
        }, 1000)
    })

    $("#bar").click(function() {
        $("nav .right").css("display", "block")
        $("#quitM").css("display", "block")
        $("#quitM").click(function() {
            $(this).css("display", "none")
            $("nav .right").css("display", "none")
        })
    })
})