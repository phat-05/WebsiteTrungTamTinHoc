window.onload = function() {
    let ad = document.getElementById("ad") 
    let btn = document.querySelectorAll("header .buttons button")
    let ind = 0
    for (let b of btn) {
        b.onclick = function() {
            for (let bt of btn)
                bt.style.cssText = "background-color: initial; opacity: 0.4;"
            for(let i = 0; i < btn.length; i++)
                if (b === btn[i]) {
                    ind = i
                }
            ad.src = `/images/ads/adv${ind + 1}.png`
            b.style.cssText = "background-color: black; opacity: 1;"
        }
    }

    let i = 0
    setInterval(function() {
        ad.src = `/images/ads/adv${i + 1}.png`
        for (let bt of btn)
            bt.style.cssText = "background-color: initial; opacity: 0.4;"
        btn[i].style.cssText = "background-color: black; opacity: 1;"
        i++
        if (i > 2) {
            i = 0
        }  
    }, 5000);

    //signup
    let signupInfo = document.querySelectorAll(".signup > input")
    for (let info of signupInfo) {
        info.value = ""
    }
    let signupBtn = document.querySelector(".signup > a")
    signupBtn.onclick = function() {
        let check = true
        for (let info of signupInfo) {
            if (info.value == "") {
                check = false
            }
        }
        if (check) {
            for (let es of document.querySelectorAll(".signup > *")) {
                es.style.display = "none"
            }
            document.querySelector(".signup > *:last-child").style.display = "block"
        }
        else {
            for (let info of signupInfo) {
                if (info.value == "") {
                    info.style.cssText = "border: 2px solid red;"
                }
                info.onfocus = function() {
                    this.style.cssText = "initial"
                }
            }
        }
    }
}
