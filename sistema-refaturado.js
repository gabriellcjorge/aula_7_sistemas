// sistema.js
// Gerenciador de playlist de musicas

var lista = [];
var b = 0;
var c = false;
var d = "";

function f1(x, y) {
  var r = x * 60 + y;
  return r;
}

function f2(s) {
  var m = Math.floor(s / 60);
  var seg = s % 60;
  if (seg < 10) {
    return m + ":0" + seg;
  }
  return m + ":" + seg;
}

function f3(lista, n) {
  var resultado = null;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].nome == n) {
      resultado = lista[i];
    }
  }
  return resultado;
}

function f4(v) {
  if (v != null) {
    if (v >= 0) {
      if (v <= 100) {
        if (typeof v === "number") {
          return true;
        }
      }
    }
  }
  return false;
}

function f5(lista) {
  var t = 0;
  for (var i = 0; i < lista.length; i++) {
    t = t + lista[i].duracao;
  }
  b = t;
  return t;
}

function f6(i) {
  if (i >= 0 && i < lista.length) {
    if (lista[i].fav == false) {
      lista[i].fav = true;
    } else {
      lista[i].fav = false;
    }
  }
}

function f7(lista, p) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].artista == p) {
      r.push(lista[i]);
    }
  }
  return r;
}

function f8(lista, g) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].genero == g) {
      r.push(lista[i]);
    }
  }
  return r;
}

function f9(lista) {
  var ct = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].fav == true) {
      ct = ct + 1;
    }
  }
  return ct;
}

function f10(lista) {
  var cp = lista.slice();
  cp.sort(function (x, y) {
    if (x.nome < y.nome) return -1;
    if (x.nome > y.nome) return 1;
    return 0;
  });
  return cp;
}

function f11(lista, p1, p2) {
  if (p1 < 0 || p1 >= lista.length) return;
  if (p2 < 0 || p2 >= lista.length) return;
  var tmp = lista[p1];
  lista[p1] = lista[p2];
  lista[p2] = tmp;
}

function f12(lista, lim) {
  var r = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].duracao <= lim) {
      r.push(lista[i]);
    }
  }
  return r;
}

function add(nm, art, gen, min, seg) {
  var obj = {};
  obj.nome = nm;
  obj.artista = art;
  obj.genero = gen;
  obj.duracao = f1(min, seg);
  obj.fav = false;
  lista.push(obj);
}

function mostra() {
  document.getElementById("musica0").innerHTML =
    lista[0].nome + " - " + lista[0].artista + " (" + f2(lista[0].duracao) + ")";
  document.getElementById("musica1").innerHTML =
    lista[1].nome + " - " + lista[1].artista + " (" + f2(lista[1].duracao) + ")";
  document.getElementById("musica2").innerHTML =
    lista[2].nome + " - " + lista[2].artista + " (" + f2(lista[2].duracao) + ")";
  document.getElementById("musica3").innerHTML =
    lista[3].nome + " - " + lista[3].artista + " (" + f2(lista[3].duracao) + ")";
  document.getElementById("musica4").innerHTML =
    lista[4].nome + " - " + lista[4].artista + " (" + f2(lista[4].duracao) + ")";
}

function rel() {
  var s = "";
  s = s + "=== RELATORIO DA PLAYLIST ===\n";
  s = s + "Total de musicas: " + lista.length + "\n";
  s = s + "Favoritas: " + f9(lista) + "\n";
  s = s + "Duracao total: " + f2(f5(lista)) + "\n";
  s = s + "\n";
  for (var i = 0; i < lista.length; i++) {
    var fav = "";
    if (lista[i].fav == true) {
      fav = " [FAVORITA]";
    }
    s =
      s +
      (i + 1) +
      ". " +
      lista[i].nome +
      " - " +
      lista[i].artista +
      " (" +
      f2(lista[i].duracao) +
      ")" +
      fav +
      "\n";
  }
  d = s;
  console.log(s);
  return s;
}
