window.onload = function() {
    let tabNames = document.querySelectorAll(".tab ul.menu > li")
    for (let i = 0; i < tabNames.length; i++) {
        tabNames[i].style.cssText = `background-image: url(/images/courses-background/tab${i + 1}.jpg);background-sizes: 100% 50%`
    }

    //tab
    let tabs = document.querySelectorAll(".tab ul.menu li a")
    let menu = document.querySelectorAll(".courses > ul")
    for (let m of menu) {
        m.style.display = "none"
    }
    menu[0].style.display = "block"
    for (let tab of tabs) {
        tab.onclick = function() {
            for (t of tabs) {
                t.style.cssText = "text-decoration: none;"
            }
            this.style.cssText = "text-decoration: 5px underline gold;"
            document.querySelector("main > h1").innerText = this.innerText
            for (let m of menu) {
                m.style.display     = "none"
            }
            let ind = this.getAttribute("rel")
            document.querySelector(`.courses > ul.${ind}`).style.display = "block"
        }
    }

    //search 
    let srch = document.getElementById("search")
    let squit = document.querySelector("#squit > i")
    let rlts = document.querySelector(".results > ul")
    rlts.parentElement.style.display = "none"
    let checkValue = ""
    srch.onfocus = function() {
        squit.classList.remove("fa-magnifying-glass")
        squit.classList.add("fa-xmark")
        document.querySelector(".results").style.display = "block"
        let name = document.querySelectorAll(".courses h2")
        setInterval(function() {
            if (srch.value != "" && srch.value != checkValue) {
                rlts.innerHTML = ""
                for (let n of name) {
                    if (n.innerText.toLowerCase().indexOf(srch.value.toLowerCase()) > -1) {
                        let html = n.parentElement.parentElement.parentElement.parentElement.outerHTML
                        rlts.innerHTML = rlts.innerHTML + html 
                    }
                }
            }
            if (srch.value == "") {
                rlts.innerHTML = ""
            }
            checkValue = srch.value
        }, 1000);
    }

    document.getElementById("squit").onclick = function() {
        squit.classList.remove("fa-xmark")
        squit.classList.add("fa-magnifying-glass")
        document.querySelector(".results").style.display = "none"
    }

}