$(document).ready(function() {
    let fbllength = $(".feedback .menu li").length
    let i = parseInt(fbllength / 2)
    $(`.feedback .menu li:nth-child(${i + 1})`).css({
        "display": "block",
        "position": "absolute",
        "top": "50%",
        "left": "50%",
        "transform": "translate(-50%, -50%)",
        "box-shadow": "0 3px 3px blue",
        "z-index": 1
    });
    $(`.feedback .menu li:nth-child(${i})`).css({
        "display": "block",
        "position": "absolute",
        "top": "50%",
        "left": "10%",
        "transform": "translate(-50%, -50%)",
        "opacity": 0.7
    });
    $(`.feedback .menu li:nth-child(${i + 2})`).css({
        "display": "block",
        "position": "absolute",
        "top": "50%",
        "left": "90%",
        "transform": "translate(-50%, -50%)",
        "opacity": 0.7
    });
    $(".feedback .fa-angle-right").click(function() {
        if (i <= fbllength - 2) {
            $(`.feedback .menu li:nth-child(${i})`).animate({
                "left": "-100%",
            }, 1000);
            $(`.feedback .menu li:nth-child(${i + 2})`).animate({
                "z-index": 1,
                "opacity": 1
            }, 100);
            $(`.feedback .menu li:nth-child(${i + 2})`).animate({
                "left": "50%",
                "box-shadow": "0 3px 3px blue",
            }, 1000);
            $(`.feedback .menu li:nth-child(${i + 1})`).animate({
                "z-index": 0,
                "opacity": 0.7
            }, 100);
            $(`.feedback .menu li:nth-child(${i + 1})`).animate({
                "left": "10%",
                "box-shadow": "none",
            }, 1000);
            $(`.feedback .menu li:nth-child(${i + 3})`).css({
                "display": "block",
                "position": "absolute",
                "top": "50%",
                "right": "-100%",
                "transform": "translate(-50%, -50%)",
                "opacity": 0.7
            })
            $(`.feedback .menu li:nth-child(${i + 3})`).animate({
                "left": "90%"
            }, 1000);
            i++
        } 
        if (i >= fbllength - 1) {
            $(".feedback .fa-angle-right").hide()
        }
        if (i > 0){
            $(".feedback .fa-angle-left").show()
        }
    })
    $(".feedback .fa-angle-left").click(function() {
        if (i >= 1) {
            $(`.feedback .menu li:nth-child(${i + 2})`).animate({
                "left": "200%"
            }, 1000);
            $(`.feedback .menu li:nth-child(${i})`).animate({
                "z-index": 1,
                "opacity": 1
            }, 100)
            $(`.feedback .menu li:nth-child(${i})`).animate({
                "left": "50%",
                "box-shadow": "0 3px 3px blue",
            }, 1000);
            $(`.feedback .menu li:nth-child(${i - 1})`).css({
                "display": "block",
                "position": "absolute",
                "top": "50%",
                "left": "-100%",
                "transform": "translate(-50%, -50%)",
                "opacity": 0.7
            })
            $(`.feedback .menu li:nth-child(${i - 1})`).animate({
                "z-index": 0,
                "opacity": 0.7
            }, 100);
            $(`.feedback .menu li:nth-child(${i - 1})`).animate({
                "left": "10%",
                "box-shadow": "none",
            }, 1000);
            $(`.feedback .menu li:nth-child(${i + 1})`).animate({
                "z-index": 0,
                "opacity": 0.7
            }, 100);
            $(`.feedback .menu li:nth-child(${i + 1})`).animate({
                "left": "90%",
            }, 1000);
            i--
        }
        if (i <= 0) {
            $(".feedback .fa-angle-left").hide()
        }
        if (i < fbllength - 1){
            $(".feedback .fa-angle-right").show()
        }
    });
});