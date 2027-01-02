var formMenu = document.getElementById("input-form");
formMenu.style.display = "none";

function editForm() {
    if (formMenu.style.display === "none") {
        formMenu.style.display = "block";
    } else {
        formMenu.style.display = "none";
    }

    var name = document.getElementById("pName").textContent;
    var role = document.getElementById("pRole").textContent;
    var available = document.getElementById("pAvailable").textContent;
    var usia = document.getElementById("pAge").textContent;
    var lokasi = document.getElementById("pLocation").textContent;
    var experience = document.getElementById("pExperience").textContent;
    var email = document.getElementById("pEmail").textContent;

    document.getElementById("inpName").value = name;
    document.getElementById("inpRole").value = role;
    document.getElementById("inpAvailability").value = available;
    document.getElementById("inpUsia").value = ProfileLogic.parseAngka(usia);
    document.getElementById("inpLokasi").value = lokasi;
    document.getElementById("inpYears").value = ProfileLogic.parseAngka(experience);
    document.getElementById("inpEmail").value = email;
    if (formMenu.style.display === "block") {
        document.getElementById("inpName").focus();
    }
}

function simpanForm() {
    var newName = document.getElementById("inpName").value;
    var newRole = document.getElementById("inpRole").value;
    var newAvailability = document.getElementById("inpAvailability").value;
    var newUsia = document.getElementById("inpUsia").value;
    var newLokasi = document.getElementById("inpLokasi").value;
    var newYears = document.getElementById("inpYears").value;
    var newEmail = document.getElementById("inpEmail").value;

    // validasi dulu: jangan ubah profil sebagian
    var error = ProfileLogic.validasiForm({
        name: newName, role: newRole, availability: newAvailability,
        usia: newUsia, lokasi: newLokasi, years: newYears, email: newEmail
    });
    if (error) {
        alert(error);
        return;
    }
    document.getElementById("pName").textContent = newName;
    document.getElementById("pRole").textContent = newRole;
    document.getElementById("pAvailable").textContent = newAvailability;
    document.getElementById("pAge").textContent = newUsia + " Tahun";
    document.getElementById("pLocation").textContent = newLokasi;
    document.getElementById("pExperience").textContent = newYears + " Tahun";
    document.getElementById("pEmail").textContent = newEmail;
    formMenu.style.display = "none";
    document.getElementById("btnEdit").focus();
}

function showMenu() {
    var menu = document.getElementById("menu");
    var box = document.getElementById("box-profile");

    if (menu.style.display === "block") {
        menu.style.display = "none";
        box.style.paddingTop = "0px";
    } else {
        menu.style.display = "block";
        box.style.paddingTop = "125px";
    }
}

// Fungsi untuk mengambil parameter dari URL (logika murni teruji
// di asset/js/profile-logic.js + tests/profile-logic.test.js).
function getUrlParameter(name) {
    return ProfileLogic.getUrlParameterFrom(location.search, name);
}

// Mengambil nilai parameter dari URL
var nama = getUrlParameter("nama");
var role = getUrlParameter("role");
var availability = getUrlParameter("availability") || getUrlParameter("Availability");
var usia = getUrlParameter("usia");
var lokasi = getUrlParameter("lokasi");
var experience = getUrlParameter("experience");
var email = getUrlParameter("email");

// Mengubah konten dalam "box-profile" berdasarkan parameter URL
if (nama) {
    document.getElementById("pName").textContent = nama;
}
if (role) {
    document.getElementById("pRole").textContent = role;
}
if (availability) {
    document.getElementById("pAvailable").textContent = availability;
}
if (ProfileLogic.angkaUrlValid(usia)) {
    document.getElementById("pAge").textContent = usia + " Tahun";
}
if (lokasi) {
    document.getElementById("pLocation").textContent = lokasi;
}
if (ProfileLogic.angkaUrlValid(experience)) {
    document.getElementById("pExperience").textContent = experience + " Tahun";
}
if (ProfileLogic.emailValid(email)) {
    document.getElementById("pEmail").textContent = email;
}


// Handler tanpa atribut inline (CSP ketat, audit #14).
document.getElementById("btnMenu").addEventListener("click", function (e) {
    e.preventDefault();
    showMenu();
});
document.getElementById("btnEdit").addEventListener("click", editForm);
document.getElementById("btnSubmit").addEventListener("click", simpanForm);

// Data pribadi dari query string tidak boleh menetap di URL/riwayat:
// bersihkan sesudah dibaca (audit #14).
if (location.search) {
    history.replaceState(null, "", location.pathname + location.hash);
}
