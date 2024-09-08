$(document).ready(function () {
    let menu = $(".courses > ul.menu")
    let courses = []
    for (let i = 0;i < menu.length;i++) {
        let Jlength = $(`.courses > ul.tab${i + 1} h2`).length
        let tmp = []
        for (let j = 0;j < Jlength;j++) {
            tmp.push($(`.courses > ul.tab${i + 1} > li:nth-child(${j + 1}) h2`))
        }
        courses.push(tmp)
    }

    let originalBtn = $("#sort").html()
    let originalElement = []
    for (let i = 0;i < menu.length;i++) {
        originalElement[i] = []
        for (let j = 0;j < courses[i].length;j++)
            originalElement[i][j] = courses[i][j].parent().parent().parent().parent()
    }
    
    $("#sort").click(function() {
        $(".sort .menu").toggleClass("show");
        $("#sort").addClass("show")
        let coursesName = []
        for (let i = 0;i < menu.length;i++) {
            coursesName[i] = []
            for (let j = 0;j < courses[i].length;j++)
                coursesName[i][j] = courses[i][j].text()
        }

        for (let i = 0;i < menu.length;i++) {
            coursesName[i].sort()
        }
        let coursesAsc = []
        for (let i = 0;i < menu.length;i++) {
            coursesAsc[i] = []
            for (let j = 0;j < courses[i].length;j++) {
                for (let k = 0;k < courses[i].length;k++) {
                    if (coursesName[i][j] == courses[i][k].text()) {
                        coursesAsc[i][j] = courses[i][k].parent().parent().parent().parent()
                    }  
                }
            }
        }

        $("#asc").click(function() {
            $("#sort").html($(this).html())
            $("#quit").addClass("show")
            $(".sort .menu").removeClass("show");
            for (let i = 0;i < menu.length;i++) {
                $(`.courses ul.tab${i + 1}`).html("")
                for (let j = 0;j < courses[i].length;j++) {
                    $(`.courses ul.tab${i + 1}`).html($(`.courses ul.tab${i + 1}`).html() + `<li> ${coursesAsc[i][j].html()} </li>`)
                }
            }
        });
        $("#desc").click(function() {
            $("#sort").html($(this).html())
            $("#quit").addClass("show")
            $(".sort .menu").removeClass("show");
            let coursesDesc = []
            for (let i = 0;i < menu.length;i++) {
                coursesDesc[i] = []
                coursesDesc[i] = coursesAsc[i].reverse()
            }

            for (let i = 0;i < menu.length;i++) {
                $(`.courses ul.tab${i + 1}`).html("")
                for (let j = 0;j < courses[i].length;j++) {
                    $(`.courses ul.tab${i + 1}`).html($(`.courses ul.tab${i + 1}`).html() + `<li> ${coursesDesc[i][j].html()} </li>`)
                }
            }
        });
    });

    $("#quit").click(function() {
        $("#sort").html(originalBtn)
        $("#quit").removeClass("show")

        for (let i = 0;i < menu.length;i++) {
            $(`.courses ul.tab${i + 1}`).html("")
            for (let j = 0;j < courses[i].length;j++) {
                $(`.courses ul.tab${i + 1}`).html($(`.courses ul.tab${i + 1}`).html() + `<li> ${originalElement[i][j].html()} </li>`)
            }
        }
    });
});