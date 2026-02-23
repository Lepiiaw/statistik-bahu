const app = {
    currentEditIndex: -1,
    
    init() {
        this.bindEvents();
        this.renderTable();
        Statistics.updateDisplay();
        Charts.init();
        console.log('Dashboard Statistik initialized successfully');
    },
    
    bindEvents() {
        document.getElementById('studentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        document.querySelectorAll('#studentForm input, #studentForm select').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleSubmit();
                }
            });
        });
        
        document.getElementById('absen').addEventListener('change', (e) => {
            this.validateAbsenInput(e.target.value);
        });
    },
    
    validateAbsenInput(absen) {
        const num = parseInt(absen);
        if (num < 1 || num > 36) {
            this.showNotification('Nomor absen harus antara 1-36!', 'error');
            document.getElementById('absen').classList.add('border-red-500');
            return false;
        }
        document.getElementById('absen').classList.remove('border-red-500');
        return true;
    },
    
    handleSubmit() {
        const absen = document.getElementById('absen').value.trim();
        const nama = document.getElementById('nama').value.trim();
        const kelas = document.getElementById('kelas').value.trim();
        const jenisKelamin = document.getElementById('jenisKelamin').value;
        const lebarBahu = parseFloat(document.getElementById('lebarBahu').value);
        
        if (!absen || !nama || !kelas || !jenisKelamin || isNaN(lebarBahu)) {
            this.showNotification('Semua field harus diisi dengan benar!', 'error');
            return;
        }
        
        if (!this.validateAbsenInput(absen)) {
            return;
        }
        
        if (lebarBahu <= 0 || lebarBahu > 200) {
            this.showNotification('Lebar bahu tidak realistis!', 'error');
            return;
        }
        
        const studentData = { absen, nama, kelas, jenisKelamin, lebarBahu };
        
        if (this.currentEditIndex === -1) {
            DataManager.add(studentData);
            this.showNotification(`Data absen ${absen} berhasil ditambahkan!`, 'success');
        } else {
            DataManager.update(this.currentEditIndex, studentData);
            this.currentEditIndex = -1;
            document.getElementById('submitBtn').innerHTML = '<i class="fas fa-save mr-2"></i>Simpan';
            this.showNotification(`Data absen ${absen} berhasil diperbarui!`, 'success');
        }
        
        this.refreshAll();
        this.resetForm();
    },
    
    editStudent(index) {
        const data = DataManager.getAll();
        const student = data[index];
        
        if (!student) return;
        
        document.getElementById('absen').value = student.absen;
        document.getElementById('nama').value = student.nama;
        document.getElementById('kelas').value = student.kelas;
        document.getElementById('jenisKelamin').value = student.jenisKelamin || '';
        document.getElementById('lebarBahu').value = student.lebarBahu;
        document.getElementById('editIndex').value = index;
        
        this.currentEditIndex = index;
        document.getElementById('submitBtn').innerHTML = '<i class="fas fa-sync mr-2"></i>Update';
        
        document.getElementById('studentForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        document.querySelector('section').classList.add('ring-4', 'ring-indigo-300');
        setTimeout(() => {
            document.querySelector('section').classList.remove('ring-4', 'ring-indigo-300');
        }, 1000);
    },
    
    deleteStudent(index) {
        const data = DataManager.getAll();
        const absen = data[index]?.absen || '';
        
        if (confirm(`Apakah Anda yakin ingin menghapus data absen ${absen}?`)) {
            DataManager.delete(index);
            this.refreshAll();
            this.showNotification(`Data absen ${absen} berhasil dihapus!`, 'success');
            
            if (this.currentEditIndex === index) {
                this.resetForm();
            }
        }
    },
    
    clearAllData() {
        if (DataManager.getAll().length === 0) {
            this.showNotification('Tidak ada data untuk dihapus!', 'error');
            return;
        }
        
        if (confirm('⚠️ PERINGATAN!\n\nApakah Anda yakin ingin menghapus SEMUA data?\nTindakan ini tidak bisa dibatalkan!')) {
            DataManager.clearAll();
            this.refreshAll();
            this.resetForm();
            this.showNotification('Semua data telah dihapus!', 'success');
        }
    },
    
    resetForm() {
        document.getElementById('studentForm').reset();
        document.getElementById('editIndex').value = -1;
        this.currentEditIndex = -1;
        document.getElementById('submitBtn').innerHTML = '<i class="fas fa-save mr-2"></i>Simpan';
        document.getElementById('absen').classList.remove('border-red-500');
    },
    
    renderTable() {
        const tbody = document.getElementById('dataTable');
        const emptyState = document.getElementById('emptyState');
        const data = DataManager.getAll();
        
        if (data.length === 0) {
            tbody.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }
        
        emptyState.classList.add('hidden');
        tbody.innerHTML = data.map((student, index) => {
            const genderClass = student.jenisKelamin === 'P' ? 'text-pink-600 bg-pink-100' : 'text-blue-600 bg-blue-100';
            const genderLabel = student.jenisKelamin === 'P' ? 'P' : 'L';
            
            return `
            <tr class="table-row border-b border-gray-100 animate-fade-in" style="animation-delay: ${index * 0.03}s">
                <td class="px-6 py-4 font-medium text-gray-900">${index + 1}</td>
                <td class="px-6 py-4">
                    <span class="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-bold">
                        ${student.absen}
                    </span>
                </td>
                <td class="px-6 py-4 font-semibold text-gray-800">${this.escapeHtml(student.nama)}</td>
                <td class="px-6 py-4 text-gray-700">
                    <span class="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">${this.escapeHtml(student.kelas)}</span>
                </td>
                <td class="px-6 py-4 text-center">
                    <span class="${genderClass} px-3 py-1 rounded-full font-bold text-sm">
                        ${genderLabel}
                    </span>
                </td>
                <td class="px-6 py-4">
                    <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">
                        ${student.lebarBahu} cm
                    </span>
                </td>
                <td class="px-6 py-4 text-center">
                    <button onclick="app.editStudent(${index})" class="edit-btn bg-blue-100 text-blue-600 px-3 py-2 rounded-lg mr-2" title="Edit Absen ${student.absen}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="app.deleteStudent(${index})" class="delete-btn bg-red-100 text-red-600 px-3 py-2 rounded-lg" title="Hapus Absen ${student.absen}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `}).join('');
    },
    
    searchData() {
        const query = document.getElementById('searchInput').value;
        const rows = document.querySelectorAll('#dataTable tr');
        const data = DataManager.getAll();
        
        rows.forEach((row, index) => {
            const student = data[index];
            if (student) {
                const match = student.nama.toLowerCase().includes(query.toLowerCase()) ||
                             student.kelas.toLowerCase().includes(query.toLowerCase()) ||
                             student.absen.toString().includes(query) ||
                             (student.jenisKelamin && student.jenisKelamin.toLowerCase().includes(query.toLowerCase()));
                row.style.display = match ? '' : 'none';
            }
        });
    },
    
    exportData() {
        if (DataManager.getAll().length === 0) {
            this.showNotification('Tidak ada data untuk diexport!', 'error');
            return;
        }
        DataManager.exportToFile();
        this.showNotification('Data berhasil diexport!', 'success');
    },
    
    importData(input) {
        const file = input.files[0];
        if (!file) return;
        
        DataManager.importFromFile(file)
            .then(() => {
                this.refreshAll();
                this.showNotification('Data berhasil diimport!', 'success');
            })
            .catch(error => {
                this.showNotification('Gagal import: ' + error.message, 'error');
            });
        
        input.value = '';
    },
    
    refreshAll() {
        this.renderTable();
        Statistics.updateDisplay();
        Charts.update();
    },
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },
    
    showNotification(message, type = 'info') {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();
        
        const div = document.createElement('div');
        div.className = `notification ${type}`;
        
        const icon = type === 'success' ? 'fa-check-circle' : 
                    type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
        
        div.innerHTML = `<i class="fas ${icon} text-xl"></i><span>${message}</span>`;
        document.body.appendChild(div);
        
        setTimeout(() => {
            div.style.opacity = '0';
            div.style.transform = 'translateX(100%)';
            setTimeout(() => div.remove(), 300);
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});