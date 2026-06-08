// ========== DATA STORAGE (localStorage) ==========
let jadwal = JSON.parse(localStorage.getItem('jadwal')) || [];
let tugas = JSON.parse(localStorage.getItem('tugas')) || [];
let catatan = JSON.parse(localStorage.getItem('catatan')) || [];

// ========== FUNGSI TANGGAL ==========
function getTodayDate() {
    const today = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return `${days[today.getDay()]}, ${today.getDate()} ${getMonthName(today.getMonth())} ${today.getFullYear()}`;
}

function getMonthName(month) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
    return months[month];
}

function getTodayDay() {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return days[new Date().getDay()];
}

// ========== JADWAL FUNCTIONS ==========
function tambahJadwal() {
    const matkul = document.getElementById('matkul')?.value;
    const hari = document.getElementById('hari')?.value;
    const jamMulai = document.getElementById('jamMulai')?.value;
    const jamSelesai = document.getElementById('jamSelesai')?.value;
    const ruangan = document.getElementById('ruangan')?.value;

    if (!matkul) {
        alert('Mata kuliah harus diisi!');
        return;
    }

    jadwal.push({ matkul, hari, jamMulai, jamSelesai, ruangan, id: Date.now() });
    localStorage.setItem('jadwal', JSON.stringify(jadwal));
    renderJadwal();
    
    // Clear form
    document.getElementById('matkul').value = '';
    document.getElementById('jamMulai').value = '';
    document.getElementById('jamSelesai').value = '';
    document.getElementById('ruangan').value = '';
}

function renderJadwal() {
    const container = document.getElementById('jadwalList');
    if (!container) return;

    const filterHari = document.getElementById('filterHari')?.value || 'semua';
    let filteredJadwal = jadwal;
    if (filterHari !== 'semua') {
        filteredJadwal = jadwal.filter(j => j.hari === filterHari);
    }

    if (filteredJadwal.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999;">Belum ada jadwal. Tambahkan jadwal kuliahmu!</p>';
        return;
    }

    container.innerHTML = filteredJadwal.map(j => `
        <div class="schedule-card">
            <div class="schedule-info">
                <h4>📖 ${j.matkul}</h4>
                <p>📅 ${j.hari} | ⏰ ${j.jamMulai || '??'}-${j.jamSelesai || '??'} | 🏢 ${j.ruangan || '-'}</p>
            </div>
            <button class="delete-btn" onclick="hapusJadwal(${j.id})">🗑 Hapus</button>
        </div>
    `).join('');
}

function hapusJadwal(id) {
    if (confirm('Hapus jadwal ini?')) {
        jadwal = jadwal.filter(j => j.id !== id);
        localStorage.setItem('jadwal', JSON.stringify(jadwal));
        renderJadwal();
        updateDashboard();
    }
}

// ========== TUGAS FUNCTIONS ==========
function tambahTugas() {
    const namaTugas = document.getElementById('namaTugas')?.value;
    const mapel = document.getElementById('mapel')?.value;
    const deadline = document.getElementById('deadline')?.value;
    const prioritas = document.getElementById('prioritas')?.value;

    if (!namaTugas) {
        alert('Nama tugas harus diisi!');
        return;
    }

    tugas.push({
        id: Date.now(),
        nama: namaTugas,
        mapel: mapel,
        deadline: deadline,
        prioritas: prioritas,
        selesai: false
    });
    localStorage.setItem('tugas', JSON.stringify(tugas));
    renderTugas();
    
    document.getElementById('namaTugas').value = '';
    document.getElementById('mapel').value = '';
    document.getElementById('deadline').value = '';
}

function renderTugas() {
    const container = document.getElementById('tugasList');
    if (!container) return;

    const filter = document.getElementById('filterTugas')?.value || 'semua';
    let filteredTugas = tugas;
    if (filter === 'belum') filteredTugas = tugas.filter(t => !t.selesai);
    if (filter === 'selesai') filteredTugas = tugas.filter(t => t.selesai);

    if (filteredTugas.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999;">Tidak ada tugas. Santai dulu! 🎉</p>';
        return;
    }

    container.innerHTML = filteredTugas.map(t => `
        <div class="task-card ${t.selesai ? 'completed' : ''}">
            <div class="task-info">
                <input type="checkbox" class="task-checkbox" ${t.selesai ? 'checked' : ''} onchange="toggleSelesai(${t.id})">
                <span class="task-title">📌 ${t.nama}</span>
                <span class="priority-${t.prioritas}">${t.prioritas === 'Tinggi' ? '🔴' : t.prioritas === 'Sedang' ? '🟡' : '🟢'} ${t.prioritas}</span>
                <span>📚 ${t.mapel || '-'}</span>
                <span>📅 ${t.deadline || 'Tidak ada deadline'}</span>
            </div>
            <button class="delete-btn" onclick="hapusTugas(${t.id})">🗑 Hapus</button>
        </div>
    `).join('');
}

function toggleSelesai(id) {
    const task = tugas.find(t => t.id === id);
    if (task) {
        task.selesai = !task.selesai;
        localStorage.setItem('tugas', JSON.stringify(tugas));
        renderTugas();
        updateDashboard();
    }
}

function hapusTugas(id) {
    if (confirm('Hapus tugas ini?')) {
        tugas = tugas.filter(t => t.id !== id);
        localStorage.setItem('tugas', JSON.stringify(tugas));
        renderTugas();
        updateDashboard();
    }
}

// ========== CATATAN FUNCTIONS ==========
function tambahCatatan() {
    const judul = document.getElementById('judulCatatan')?.value;
    const isi = document.getElementById('isiCatatan')?.value;

    if (!judul) {
        alert('Judul catatan harus diisi!');
        return;
    }

    catatan.unshift({
        id: Date.now(),
        judul: judul,
        isi: isi,
        tanggal: new Date().toLocaleDateString('id-ID')
    });
    localStorage.setItem('catatan', JSON.stringify(catatan));
    renderCatatan();
    
    document.getElementById('judulCatatan').value = '';
    document.getElementById('isiCatatan').value = '';
}

function renderCatatan() {
    const container = document.getElementById('catatanList');
    if (!container) return;

    if (catatan.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999;">Belum ada catatan. Mulai catat materi belajarmu!</p>';
        return;
    }

    container.innerHTML = catatan.map(c => `
        <div class="note-card">
            <div class="note-title">📝 ${c.judul}</div>
            <div class="note-content">${c.isi.substring(0, 200)}${c.isi.length > 200 ? '...' : ''}</div>
            <div class="note-date">🕐 ${c.tanggal}</div>
            <button class="delete-btn" style="margin-top:10px;" onclick="hapusCatatan(${c.id})">🗑 Hapus</button>
        </div>
    `).join('');
}

function hapusCatatan(id) {
    if (confirm('Hapus catatan ini?')) {
        catatan = catatan.filter(c => c.id !== id);
        localStorage.setItem('catatan', JSON.stringify(catatan));
        renderCatatan();
        updateDashboard();
    }
}

// ========== DASHBOARD UPDATE ==========
function updateDashboard() {
    // Update tanggal
    const todayDateElem = document.getElementById('todayDate');
    if (todayDateElem) todayDateElem.innerText = getTodayDate();

    // Update jadwal hari ini
    const today = getTodayDay();
    const todaySchedules = jadwal.filter(j => j.hari === today);
    const todayScheduleElem = document.getElementById('todaySchedule');
    if (todayScheduleElem) {
        if (todaySchedules.length > 0) {
            todayScheduleElem.innerHTML = todaySchedules.map(j => `📖 ${j.matkul} (${j.jamMulai || '?'}-${j.jamSelesai || '?'})`).join('<br>');
        } else {
            todayScheduleElem.innerHTML = 'Tidak ada jadwal hari ini. Santai! 🎉';
        }
    }

    // Update pending tasks
    const pendingTasks = tugas.filter(t => !t.selesai).length;
    const pendingElem = document.getElementById('pendingTasks');
    if (pendingElem) pendingElem.innerText = pendingTasks;

    // Update total notes
    const totalNotesElem = document.getElementById('totalNotes');
    if (totalNotesElem) totalNotesElem.innerText = catatan.length;
}

// ========== QUOTE MOTIVASI ==========
const quotes = [
    '"Belajar tanpa target sama seperti berlayar tanpa arah"',
    '"Sukses bukanlah final, kegagalan bukanlah fatal"',
    '"Jangan bandingkan dirimu dengan orang lain"',
    '"Setiap hari adalah kesempatan baru untuk belajar"',
    '"Disiplin lebih penting daripada motivasi"'
];

function setRandomQuote() {
    const quoteElem = document.getElementById('motivationQuote');
    if (quoteElem) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteElem.innerText = quotes[randomIndex];
    }
}

// ========== INITIALIZE ==========
function init() {
    updateDashboard();
    setRandomQuote();
    
    // Render data jika di halaman yang sesuai
    if (document.getElementById('jadwalList')) renderJadwal();
    if (document.getElementById('tugasList')) renderTugas();
    if (document.getElementById('catatanList')) renderCatatan();
}

// Jalankan init saat halaman load
document.addEventListener('DOMContentLoaded', init);