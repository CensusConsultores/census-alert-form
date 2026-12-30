// node --test  · ?src= llega al panel como origen; lo demás no cambia.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../src/components/Analitica.astro", import.meta.url), "utf8")
  .match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];

function refDe(search, referrer = "") {
  const salidas = [];
  const nada = () => {};
  vm.runInNewContext(js, {
    API: "x", URLSearchParams, setInterval: nada, addEventListener: nada,
    sessionStorage: { getItem: () => "s1", setItem: nada },
    location: { hostname: "censusalert.com", pathname: "/", search },
    document: { referrer, readyState: "complete", addEventListener: nada, querySelectorAll: () => [] },
    navigator: { sendBeacon: (_, b) => salidas.push(JSON.parse(b.texto)) },
    Blob: function (p) { this.texto = p[0]; }, window: {},
  });
  assert.equal(salidas.length, 1);
  return salidas[0].ref;
}

test("origen de la visita", () => {
  assert.equal(refDe("?src=libro-qr"), "https://libro-qr");
  assert.equal(refDe("?src=libro-clic", "https://google.com/"), "https://libro-clic");
  assert.equal(refDe("", "https://google.com/"), "https://google.com/");
  assert.equal(refDe(""), undefined);
  for (const malo of ["<script>", "evil.com/x", "", "123", "directo", "libro-qr2", "LIBRO-QR"])
    assert.equal(refDe("?src=" + encodeURIComponent(malo), "https://google.com/"), "https://google.com/");
});
