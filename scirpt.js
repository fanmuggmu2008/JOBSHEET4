function evaluasiSkor() {
    // 1. Ambil nilai dari input HTML
    const inputNilai = document.getElementById('inputNilai'); // Sesuaikan ID jika beda
    const boxHasil = document.getElementById('box-hasil');
    
    const nilai = parseFloat(inputNilai.value);

    // Validasi input kosong atau bukan angka
    if (isNaN(nilai) || nilai < 0 || nilai > 100) {
        boxHasil.className = 'alert alert-warning';
        boxHasil.innerHTML = 'Silakan masukkan nilai yang valid (0 - 100)!';
        return;
    }

    // 2. Logika KKM (Lulus / Remedial) & Percabangan Bertingkat Grade Nilai
    let statusKKM = '';
    let gradeText = '';
    let alertClass = '';

    if (nilai >= 90) {
        statusKKM = 'LULUS';
        gradeText = '(Grade: A - Istimewa)';
        alertClass = 'alert-success';
    } else if (nilai >= 80 && nilai <= 89) {
        statusKKM = 'LULUS';
        gradeText = '(Grade: B - Baik)';
        alertClass = 'alert-info';
    } else if (nilai >= 75 && nilai <= 79) {
        statusKKM = 'LULUS';
        gradeText = '(Grade: C - Cukup)';
        alertClass = 'alert-primary';
    } else { // Nilai < 75
        statusKKM = 'REMEDIAL';
        gradeText = '(Grade: D - Kurang)';
        alertClass = 'alert-danger';
    }

    // 3. Tampilkan pesan menyatu di kotak output `box-hasil`
    boxHasil.className = `alert ${alertClass} mt-3`;
    boxHasil.innerHTML = `<strong>Status: ${statusKKM}</strong> ${gradeText} — Nilai Anda: <strong>${nilai}</strong>`;
}