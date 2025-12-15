function showJadwal(type) {
  // sembunyiin semua konten
  const contents = document.querySelectorAll('.jadwal-content');
  contents.forEach(c => c.classList.remove('active'));

  // matiin semua tombol
  const buttons = document.querySelectorAll('.jadwal-toggle button');
  buttons.forEach(b => b.classList.remove('active'));

  // tampilkan yg dipilih
  document.getElementById(type).classList.add('active');

  // aktifin tombol yg diklik
  event.target.classList.add('active');
}