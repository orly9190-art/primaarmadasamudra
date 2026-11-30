/*
 * PT Prima Armada Samudra - POPUP PERINGATAN PENIPUAN
 *
 * Muncul sebagai jendela di atas halaman (tanpa pindah halaman) SEKALI SAAT
 * website dibuka. Setelah itu, berpindah ke halaman lain (termasuk ganti bahasa)
 * tidak memunculkannya lagi. Popup tampil lagi saat website dibuka kembali,
 * yaitu di tab/jendela baru atau setelah browser ditutup.
 *
 * Mengubah isi pesan: edit teks pada objek PESAN di bawah (id = Indonesia,
 * en = Inggris, zh = Mandarin). Mematikan popup: isi PAS_CONFIG.popupPeringatan = false
 * pada assets/js/pas-config.js, atau hapus baris <script ... site-popup.js> di halaman.
 */
(function (g, d) {
  'use strict';

  var CFG = g.PAS_CONFIG = g.PAS_CONFIG || {};
  if (CFG.popupPeringatan === false) return;

  // sekali per kunjungan: penanda disimpan di sessionStorage (per tab, hilang saat tab ditutup)
  var KUNCI = 'pas-popup-peringatan';
  try { if (g.sessionStorage.getItem(KUNCI)) return; } catch (e) {}

  var LG = (d.documentElement.getAttribute('lang') || 'en').slice(0, 2);
  var BHS = (LG === 'id' || LG === 'zh') ? LG : 'en';
  var DEEP = '#0A2240', SAND = '#C9872F', BIRU = '#13508C';

  var PESAN = {
    id: {
      label: 'Peringatan Penting',
      judul: 'Waspada Penipuan yang Mengatasnamakan Kami',
      pembuka: 'Website ini adalah website resmi PT Prima Armada Samudra. Belakangan marak pihak tidak bertanggung jawab yang memakai nama, logo, atau tampilan perusahaan kami, termasuk lewat website, akun media sosial, WhatsApp, atau email palsu.',
      daftar: [
        'Website lain yang mengaku sebagai PT Prima Armada Samudra bukan bagian dari perusahaan kami.',
        'Lakukan pembayaran hanya ke rekening atas nama PT Prima Armada Samudra, dan pastikan nomor rekening kepada kami lewat kontak resmi di halaman Kontak sebelum mentransfer.',
        'Waspadai pihak yang meminta transfer ke rekening pribadi, mendesak pembayaran segera, atau mengubah rekening secara mendadak.',
        'Jangan memberikan kode OTP, kata sandi, atau data pribadi kepada siapa pun yang mengaku dari kami.',
        'Informasi lowongan kerja resmi hanya ada di halaman Karir website ini.'
      ],
      penutup: 'Jika Anda menemukan hal mencurigakan atau ragu, hubungi kami melalui halaman Kontak sebelum melanjutkan transaksi.',
      tombol: 'Saya Mengerti',
      kontak: 'Buka halaman Kontak',
      tutup: 'Tutup peringatan'
    },
    en: {
      label: 'Important Notice',
      judul: 'Beware of Scams Using Our Name',
      pembuka: 'This is the official website of PT Prima Armada Samudra. Unscrupulous parties may use our company name, logo, or look, including through fake websites, social media accounts, WhatsApp, or emails.',
      daftar: [
        'Any other website claiming to be PT Prima Armada Samudra is not part of our company.',
        'Only make payments to an account in the name of PT Prima Armada Samudra, and confirm the account number with us through the official contacts on the Contact page before transferring.',
        'Be careful of anyone who asks for a transfer to a personal account, pressures you to pay immediately, or suddenly changes the account.',
        'Never share OTP codes, passwords, or personal data with anyone claiming to be from us.',
        'Official job vacancies are published only on the Careers page of this website.'
      ],
      penutup: 'If you notice anything suspicious or are unsure, contact us through the Contact page before going ahead with any transaction.',
      tombol: 'I Understand',
      kontak: 'Go to Contact page',
      tutup: 'Close notice'
    },
    zh: {
      label: '重要提示',
      judul: '谨防冒用本公司名义的诈骗',
      pembuka: '本网站为 PT Prima Armada Samudra 的官方网站。不法分子可能通过虚假网站、社交媒体账号、WhatsApp 或电子邮件，冒用本公司的名称、标识或页面样式。',
      daftar: [
        '其他自称 PT Prima Armada Samudra 的网站与本公司无关。',
        '请仅向户名为 PT Prima Armada Samudra 的账户付款，转账前请通过“联系我们”页面的官方联系方式向我们核实账号。',
        '如对方要求转入个人账户、催促立即付款或临时更换收款账户，请提高警惕。',
        '切勿向自称来自本公司的任何人透露验证码（OTP）、密码或个人信息。',
        '本公司官方招聘信息仅发布在本网站的“职业发展”页面。'
      ],
      penutup: '如发现可疑情况或有任何疑问，请在交易前通过“联系我们”页面与我们确认。',
      tombol: '我已了解',
      kontak: '前往联系我们页面',
      tutup: '关闭提示'
    }
  };
  var T = PESAN[BHS];

  function halamanKontak() {
    var p = (g.location.pathname || '');
    var dalamFolder = /\/(id|zh)\/[^\/]*$/.test(p);
    return (dalamFolder ? '' : (BHS === 'en' ? '' : (BHS + '/'))) + 'kontak.html';
  }

  function siap(fn) {
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  siap(function () {
    // jangan tampil saat Mode Edit aktif atau di panel admin
    if (d.querySelector('.pas-chip')) return;
    if (/\/admin\//.test(g.location.pathname || '')) return;

    try { g.sessionStorage.setItem(KUNCI, '1'); } catch (e) {}

    var lamaGulir = d.body.style.overflow;
    var fokusSebelum = d.activeElement;

    var gaya = d.createElement('style');
    gaya.setAttribute('data-runtime', ''); gaya.setAttribute('data-noedit', '');
    gaya.textContent =
      '@keyframes pasPopIn{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}' +
      '@keyframes pasPopFade{from{opacity:0}to{opacity:1}}' +
      '.pas-pop-lapis{position:fixed;inset:0;z-index:2147482000;background:rgba(10,34,64,.78);' +
        'display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;' +
        'animation:pasPopFade .25s ease-out;font-family:Barlow,Arial,sans-serif}' +
      '.pas-pop-kotak{position:relative;background:#fff;color:#1C2733;width:100%;max-width:580px;max-height:100%;' +
        'overflow:auto;border-radius:4px;border-top:5px solid ' + SAND + ';box-shadow:0 24px 70px rgba(0,0,0,.45);' +
        'animation:pasPopIn .3s ease-out;box-sizing:border-box}' +
      '.pas-pop-kepala{background:' + DEEP + ';color:#fff;padding:22px 56px 20px 26px}' +
      '.pas-pop-label{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-weight:700;font-size:12px;' +
        'letter-spacing:2.4px;text-transform:uppercase;color:#E8B46A}' +
      '.pas-pop-judul{margin:0;font-weight:700;font-size:23px;line-height:1.25}' +
      '.pas-pop-isi{padding:22px 26px 8px}' +
      '.pas-pop-isi p{margin:0 0 14px;font-size:15.5px;line-height:1.7;color:#3b4b5c}' +
      '.pas-pop-isi ul{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:11px}' +
      '.pas-pop-isi li{display:flex;gap:11px;align-items:flex-start;font-size:15px;line-height:1.6;color:#1C2733}' +
      '.pas-pop-isi li svg{flex:none;margin-top:3px}' +
      '.pas-pop-aksi{display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:12px 26px 24px}' +
      '.pas-pop-ok{min-height:48px;padding:0 30px;border:0;border-radius:2px;background:' + SAND + ';color:#fff;' +
        'font:inherit;font-weight:700;font-size:16px;cursor:pointer}' +
      '.pas-pop-ok:hover{background:#b3771f}' +
      '.pas-pop-kontak{min-height:48px;display:inline-flex;align-items:center;font-weight:600;font-size:15px;' +
        'color:' + BIRU + ';text-decoration:underline;text-underline-offset:3px}' +
      '.pas-pop-x{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;border-radius:50%;' +
        'background:rgba(255,255,255,.14);color:#fff;font:700 24px/1 Arial,sans-serif;cursor:pointer}' +
      '.pas-pop-x:hover{background:rgba(255,255,255,.28)}' +
      '.pas-pop-ok:focus-visible,.pas-pop-x:focus-visible,.pas-pop-kontak:focus-visible{outline:3px solid #8FC6EA;outline-offset:2px}' +
      '@media (max-width:520px){.pas-pop-judul{font-size:20px}.pas-pop-kepala{padding:20px 52px 18px 20px}' +
        '.pas-pop-isi{padding:18px 20px 6px}.pas-pop-aksi{padding:10px 20px 20px}.pas-pop-ok{width:100%}}' +
      '@media (prefers-reduced-motion:reduce){.pas-pop-lapis,.pas-pop-kotak{animation:none}}' +
      '@media print{.pas-pop-lapis{display:none}}';
    d.head.appendChild(gaya);

    var tanda = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="' + SAND +
      '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12l4.5 4.5L19 7"/></svg>';
    var perisai = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M12 8v5"/><path d="M12 16.5h.01"/></svg>';

    var lapis = d.createElement('div');
    lapis.className = 'pas-pop-lapis';
    lapis.setAttribute('data-runtime', ''); lapis.setAttribute('data-noedit', '');
    lapis.setAttribute('role', 'dialog');
    lapis.setAttribute('aria-modal', 'true');
    lapis.setAttribute('aria-labelledby', 'pas-pop-judul');
    lapis.setAttribute('aria-describedby', 'pas-pop-isi');

    var butir = '';
    for (var i = 0; i < T.daftar.length; i++) butir += '<li>' + tanda + '<span></span></li>';

    lapis.innerHTML =
      '<div class="pas-pop-kotak">' +
        '<div class="pas-pop-kepala">' +
          '<p class="pas-pop-label">' + perisai + '<span class="pas-pop-lbl"></span></p>' +
          '<h2 class="pas-pop-judul" id="pas-pop-judul"></h2>' +
          '<button type="button" class="pas-pop-x" aria-label="">&times;</button>' +
        '</div>' +
        '<div class="pas-pop-isi" id="pas-pop-isi">' +
          '<p class="pas-pop-buka"></p><ul>' + butir + '</ul><p class="pas-pop-tutup"></p>' +
        '</div>' +
        '<div class="pas-pop-aksi">' +
          '<button type="button" class="pas-pop-ok"></button>' +
          '<a class="pas-pop-kontak" href=""></a>' +
        '</div>' +
      '</div>';

    // isi teks lewat textContent agar aman dan tidak ditafsirkan sebagai HTML
    function isi(sel, teks) { lapis.querySelector(sel).textContent = teks; }
    isi('.pas-pop-lbl', T.label);
    isi('.pas-pop-judul', T.judul);
    isi('.pas-pop-buka', T.pembuka);
    isi('.pas-pop-tutup', T.penutup);
    isi('.pas-pop-ok', T.tombol);
    var tautan = lapis.querySelector('.pas-pop-kontak');
    tautan.textContent = T.kontak;
    tautan.href = halamanKontak();
    lapis.querySelector('.pas-pop-x').setAttribute('aria-label', T.tutup);
    var spans = lapis.querySelectorAll('li span');
    for (var j = 0; j < spans.length; j++) spans[j].textContent = T.daftar[j];

    function tutup() {
      d.removeEventListener('keydown', tombol, true);
      d.body.style.overflow = lamaGulir;
      if (lapis.parentNode) lapis.parentNode.removeChild(lapis);
      if (fokusSebelum && fokusSebelum.focus) { try { fokusSebelum.focus(); } catch (e) {} }
    }

    // fokus dikunci di dalam popup selama terbuka
    function tombol(e) {
      if (e.key === 'Escape') { e.preventDefault(); tutup(); return; }
      if (e.key !== 'Tab') return;
      var dapat = lapis.querySelectorAll('button, a[href]');
      if (!dapat.length) return;
      var awal = dapat[0], akhir = dapat[dapat.length - 1];
      if (e.shiftKey && d.activeElement === awal) { e.preventDefault(); akhir.focus(); }
      else if (!e.shiftKey && d.activeElement === akhir) { e.preventDefault(); awal.focus(); }
    }

    lapis.querySelector('.pas-pop-ok').addEventListener('click', tutup);
    lapis.querySelector('.pas-pop-x').addEventListener('click', tutup);
    lapis.addEventListener('mousedown', function (e) { if (e.target === lapis) tutup(); });
    d.addEventListener('keydown', tombol, true);

    d.body.style.overflow = 'hidden';
    d.body.appendChild(lapis);
    lapis.querySelector('.pas-pop-ok').focus();
  });
})(window, document);
