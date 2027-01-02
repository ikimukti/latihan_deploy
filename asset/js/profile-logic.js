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
    // Detail validasi: {field, message} atau null. Field menunjuk
    // input pertama yang salah agar UI bisa aria-invalid + fokus.
    function validasiFormDetail(v) {
        var wajib = ["name", "role", "availability", "usia",
                     "lokasi", "years", "email"];
        for (var i = 0; i < wajib.length; i++) {
            if (!String(v[wajib[i]] || "").trim()) {
                return { field: wajib[i], message: "Mohon isi semua field!" };
            }
        }
        if (!angkaUrlValid(String(v.usia))) {
            return { field: "usia", message: "Usia harus angka!" };
        }
        if (!angkaUrlValid(String(v.years))) {
            return { field: "years", message: "Pengalaman harus angka!" };
        }
        if (!emailValid(v.email)) {
            return { field: "email", message: "Email tidak valid!" };
        }
        return null;
    }

    function validasiForm(v) {
        var d = validasiFormDetail(v);
        return d ? d.message : null;
    }

    var api = {
        parseAngka: parseAngka,
        angkaUrlValid: angkaUrlValid,
        emailValid: emailValid,
        getUrlParameterFrom: getUrlParameterFrom,
        validasiForm: validasiForm,
        validasiFormDetail: validasiFormDetail
    };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
    global.ProfileLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
