// membuat validasi login
let user = document.getElementById('username')
let pass = document.getElementById('password')

function validasilogin() {
    if (user.value == "admin" && pass.value == "123") {
        alert("Selamat udah login")
        return true
    } else {
        alert("Maaf")
        return false
    }
}