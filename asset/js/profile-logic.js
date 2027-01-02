// Logika murni profil (tanpa DOM) agar bisa diuji dengan node --test
// (issue #17). Dimuat sebelum profile.js; di Node diekspor via module.
(function (global) {
    "use strict";

    // "21 Tahun" -> 21; teks tanpa angka -> "" (input number tidak
    // boleh terisi teks, bug form lama).
    function parseAngka(teks) {
        var angka = parseInt(teks, 10);
        return isNaN(angka) ? "" : angka;
    }

    // Usia/pengalaman dari parameter URL: hanya 1-3 digit.
    function angkaUrlValid(nilai) {
        return /^\d{1,3}$/.test(nilai || "");
    }

    function emailValid(email) {
        if (!email) { return false; }
        var at = email.indexOf("@");
        return at > 0 && at < email.length - 1;
    }

    // Ambil parameter dari query string; malformed (%E0%A4%A) -> ""
    // bukan URIError.
    function getUrlParameterFrom(search, name) {
        var escaped = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
        var regex = new RegExp("[\\?&]" + escaped + "=([^&#]*)");
        var results = regex.exec(search || "");
        if (results === null) { return ""; }
        try {
            return decodeURIComponent(results[1].replace(/\+/g, " "));
        } catch (e) {
            return "";
        }
    }

    // Validasi form edit profil: pesan error atau null bila valid.
    // Semua field wajib; email harus valid; usia/years angka 1-3 digit.
    function validasiForm(v) {
        if (!v.name || !v.role || !v.availability || !v.usia ||
            !v.lokasi || !v.years || !v.email) {
            return "Mohon isi semua field!";
        }
        if (!angkaUrlValid(String(v.usia)) || !angkaUrlValid(String(v.years))) {
            return "Usia dan pengalaman harus angka!";
        }
        if (!emailValid(v.email)) {
            return "Email tidak valid!";
        }
        return null;
    }

    var api = {
        parseAngka: parseAngka,
        angkaUrlValid: angkaUrlValid,
        emailValid: emailValid,
        getUrlParameterFrom: getUrlParameterFrom,
        validasiForm: validasiForm
    };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
    global.ProfileLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
