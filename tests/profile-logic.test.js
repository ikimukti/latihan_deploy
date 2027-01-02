// Test logika form/parameter URL (issue #17): node --test tests/profile-logic.test.js
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const logic = require("../asset/js/profile-logic.js");

test("parseAngka mengekstrak angka dari teks usia", () => {
    assert.equal(logic.parseAngka("21 Tahun"), 21);
    assert.equal(logic.parseAngka("5 Tahun"), 5);
    assert.equal(logic.parseAngka(""), "");
    assert.equal(logic.parseAngka("bukan angka"), "");
});

test("angkaUrlValid hanya 1-3 digit", () => {
    assert.equal(logic.angkaUrlValid("21"), true);
    assert.equal(logic.angkaUrlValid("123"), true);
    assert.equal(logic.angkaUrlValid("1234"), false);
    assert.equal(logic.angkaUrlValid("21 Tahun"), false);
    assert.equal(logic.angkaUrlValid(""), false);
    assert.equal(logic.angkaUrlValid("-1"), false);
});

test("emailValid menolak tanpa @ / @ di ujung", () => {
    assert.equal(logic.emailValid("a@b.id"), true);
    assert.equal(logic.emailValid("tanpa-at"), false);
    assert.equal(logic.emailValid("@b.id"), false);
    assert.equal(logic.emailValid("a@"), false);
    assert.equal(logic.emailValid(""), false);
});

test("getUrlParameterFrom membaca dan men-decode parameter", () => {
    const s = "?nama=Budi+Santoso&usia=21&email=a%40b.id";
    assert.equal(logic.getUrlParameterFrom(s, "nama"), "Budi Santoso");
    assert.equal(logic.getUrlParameterFrom(s, "usia"), "21");
    assert.equal(logic.getUrlParameterFrom(s, "email"), "a@b.id");
    assert.equal(logic.getUrlParameterFrom(s, "tidakada"), "");
    assert.equal(logic.getUrlParameterFrom("", "nama"), "");
});

test("getUrlParameterFrom malformed tidak melempar URIError", () => {
    assert.equal(logic.getUrlParameterFrom("?nama=%E0%A4%A", "nama"), "");
});

test("validasiForm menolak field kosong, angka rusak, email rusak", () => {
    const valid = {
        name: "Budi", role: "Dev", availability: "Full Time",
        usia: "21", lokasi: "Kediri", years: "5", email: "a@b.id"
    };
    assert.equal(logic.validasiForm(valid), null);
    assert.match(logic.validasiForm({ ...valid, name: "" }), /semua field/);
    assert.match(logic.validasiForm({ ...valid, usia: "21 Tahun" }), /angka/);
    assert.match(logic.validasiForm({ ...valid, years: "lima" }), /angka/);
    assert.match(logic.validasiForm({ ...valid, email: "rusak" }), /Email/);
});

test("semua id getElementById ada di index.html", () => {
    const root = path.join(__dirname, "..");
    const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
    const js = fs.readFileSync(path.join(root, "asset/js/profile.js"), "utf8");
    const ids = [...js.matchAll(/getElementById\("([^"]+)"\)/g)].map((m) => m[1]);
    assert.ok(ids.length > 0);
    for (const id of new Set(ids)) {
        assert.ok(html.includes(`id="${id}"`), `id ${id} hilang di index.html`);
    }
    // profile-logic.js harus dimuat sebelum profile.js
    assert.ok(html.indexOf("profile-logic.js") < html.indexOf("profile.js"));
    assert.ok(html.indexOf("profile-logic.js") !== -1);
});
