window.onload = function() {
    let btn = document.getElementById("login-btn")
    let inputs = document.querySelectorAll(".form input")
    for (let input of inputs) {
        input.onfocus = function() {
            this.style.cssText = "border-color: black;"
        }
        input.onblur = function() {
            if (this.value == "") {
                this.style.cssText = "border-color: rgba(0, 0, 0, 0.5);"
            }
        }
    }

    btn.onclick = function() {
        for (let input of inputs) {
            if (input.value == "") {
                input.style.cssText = "border-color: red;"
            }
        }
        if (inputs[2] != inputs[3]) {
            alert("Xác nhận mật khẩu không đúng!")
            inputs[3].style.cssText = "border-color: red; color: red"
        }
    }
}