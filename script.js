const input = document.getElementById('isbn');
const hasilCard = document.getElementById('hasilCard');
const hasilEl = document.getElementById('hasil');
const detailEl = document.getElementById('detail');

function bersihkan(s){ return s.replace(/[\s-]/g, '').toUpperCase(); }

function tabel(digits, bobot, hasilKali){
  let h = '<table><tr><th>Digit</th>' + digits.map(d=>`<td>${d}</td>`).join('') + '</tr>';
  h += '<tr><th>Bobot</th>' + bobot.map(b=>`<td>${b}</td>`).join('') + '</tr>';
  h += '<tr><th>Hasil</th>' + hasilKali.map(x=>`<td>${x}</td>`).join('') + '</tr></table>';
  return h;
}

function cekISBN13(s){
  const digits = s.split('').map(Number);
  const bobot = digits.map((_, i) => i % 2 === 0 ? 1 : 3);
  const kali = digits.map((d, i) => d * bobot[i]);
  const jumlah = kali.reduce((a,b)=>a+b, 0);
  const sisa = jumlah % 10;
  const valid = sisa === 0;
  // digit cek yang seharusnya
  const jumlah12 = kali.slice(0,12).reduce((a,b)=>a+b, 0);
  const seharusnya = (10 - (jumlah12 % 10)) % 10;
  let d = '<b>Jenis:</b> ISBN-13<br>' + tabel(digits, bobot, kali);
  d += `<b>Jumlah</b> = ${kali.join(' + ')} = <b>${jumlah}</b><br>`;
  d += `<b>${jumlah} mod 10</b> = <b>${sisa}</b> ${valid ? '(= 0, valid)' : '(bukan 0, tidak valid)'}<br>`;
  if (!valid) d += `<br>Jika digit sebelumnya benar, digit terakhir seharusnya <b>${seharusnya}</b>, bukan ${digits[12]}.`;
  return {valid, html:d};
}

function cekISBN10(s){
  const digits = s.split('').map(c => c === 'X' ? 10 : Number(c));
  const bobot = digits.map((_, i) => 10 - i);
  const kali = digits.map((d, i) => d * bobot[i]);
  const jumlah = kali.reduce((a,b)=>a+b, 0);
  const sisa = jumlah % 11;
  const valid = sisa === 0;
  const jumlah9 = kali.slice(0,9).reduce((a,b)=>a+b, 0);
  const cd = (11 - (jumlah9 % 11)) % 11;
  const seharusnya = cd === 10 ? 'X' : cd;
  let d = '<b>Jenis:</b> ISBN-10<br>' + tabel(s.split(''), bobot, kali);
  d += `<b>Jumlah</b> = ${kali.join(' + ')} = <b>${jumlah}</b><br>`;
  d += `<b>${jumlah} mod 11</b> = <b>${sisa}</b> ${valid ? '(= 0, valid)' : '(bukan 0, tidak valid)'}<br>`;
  if (!valid) d += `<br>Jika digit sebelumnya benar, digit terakhir seharusnya <b>${seharusnya}</b>, bukan ${s[9]}.`;
  return {valid, html:d};
}

function proses(){
  const s = bersihkan(input.value);
  hasilCard.style.display = 'block';
  let r;
  if (s.length === 13 && /^97[89]\d{10}$/.test(s)) r = cekISBN13(s);
  else if (s.length === 10 && /^\d{9}[\dX]$/.test(s)) r = cekISBN10(s);
  else {
    hasilEl.className = 'hasil bad';
    hasilEl.textContent = 'Format salah';
    detailEl.innerHTML = '<p>ISBN harus 10 digit (digit terakhir boleh X) atau 13 digit berawalan 978 atau 979. Tanda strip dan spasi boleh dipakai.</p>';
    return;
  }
  hasilEl.className = 'hasil ' + (r.valid ? 'ok' : 'bad');
  hasilEl.textContent = r.valid ? 'ISBN VALID' : 'ISBN TIDAK VALID';
  detailEl.innerHTML = r.html;
}

document.getElementById('cek').addEventListener('click', proses);
input.addEventListener('keydown', e => { if (e.key === 'Enter') proses(); });
document.getElementById('reset').addEventListener('click', () => {
  input.value = ''; hasilCard.style.display = 'none'; input.focus();
});
document.querySelectorAll('.contoh a').forEach(a => a.addEventListener('click', () => {
  input.value = a.dataset.v; proses();
}));
