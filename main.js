 function cariKata() {
    const artikel = document.getElementById("artikel").value.toLowerCase();
    const kata = document.getElementById("cariKata").value.toLowerCase().trim();
    if (!kata) {
      alert("Masukkan kata untuk dicari!");
      return;
    }
    const kataArray = artikel.split(/\s+/);
    let count = 0;
    kataArray.forEach(k => {
      if (k.replace(/[.,!?;:]/g, "") === kata) count++;
    });
    document.getElementById("output").textContent = `Kata "${kata}" ditemukan sebanyak ${count} kali.`;
  }

  function gantiKata() {
    const artikel = document.getElementById("artikel").value;
    const kataLama = document.getElementById("kataLama").value;
    const kataBaru = document.getElementById("kataBaru").value;
    if (!kataLama || !kataBaru) {
      alert("Masukkan kata lama dan kata baru!");
      return;
    }
    const regex = new RegExp(kataLama, "g"); 
    const hasil = artikel.replace(regex, kataBaru);
    document.getElementById("output").textContent = hasil;
  }

  function urutkanKata() {
    const artikel = document.getElementById("artikel").value.toLowerCase();
    const kataArray = artikel.replace(/[.,!?;:]/g, "").split(/\s+/);
    const kataUnik = [...new Set(kataArray)].sort();
    document.getElementById("output").textContent = kataUnik.join("\n");
  }