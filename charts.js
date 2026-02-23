/**
 * Charts Module
 * Mengelola visualisasi data menggunakan Chart.js
 */

const Charts = {
    instances: {
        barMale: null,
        barFemale: null,
        pieMale: null,
        pieFemale: null
    },
    
    // Konfigurasi warna
    colors: {
        male: {
            primary: 'rgba(59, 130, 246, 0.8)',
            border: 'rgba(59, 130, 246, 1)',
            bg: 'rgba(59, 130, 246, 0.1)'
        },
        female: {
            primary: 'rgba(236, 72, 153, 0.8)',
            border: 'rgba(236, 72, 153, 1)',
            bg: 'rgba(236, 72, 153, 0.1)'
        },
        secondary: [
            'rgba(255, 99, 132, 0.8)',
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 206, 86, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(153, 102, 255, 0.8)',
            'rgba(255, 159, 64, 0.8)'
        ]
    },
    
    /**
     * Inisialisasi semua grafik
     */
    init() {
        this.initBarChartMale();
        this.initBarChartFemale();
        this.initPieChartMale();
        this.initPieChartFemale();
    },
    
    /**
     * Inisialisasi Bar Chart Laki-laki
     */
    initBarChartMale() {
        const ctx = document.getElementById('barChartMale');
        if (!ctx) return;
        
        const data = this.getBarChartData('L');
        
        this.instances.barMale = new Chart(ctx, {
            type: 'bar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Lebar Bahu Siswa Laki-laki',
                        font: { size: 16, weight: 'bold', family: 'Inter' },
                        padding: 20
                    },
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return `Lebar Bahu: ${context.parsed.y} cm`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Lebar Bahu (cm)',
                            font: { weight: 'bold' }
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Nama Siswa',
                            font: { weight: 'bold' }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeOutQuart'
                }
            }
        });
    },
    
    /**
     * Inisialisasi Bar Chart Perempuan
     */
    initBarChartFemale() {
        const ctx = document.getElementById('barChartFemale');
        if (!ctx) return;
        
        const data = this.getBarChartData('P');
        
        this.instances.barFemale = new Chart(ctx, {
            type: 'bar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Lebar Bahu Siswa Perempuan',
                        font: { size: 16, weight: 'bold', family: 'Inter' },
                        padding: 20
                    },
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return `Lebar Bahu: ${context.parsed.y} cm`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Lebar Bahu (cm)',
                            font: { weight: 'bold' }
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.05)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Nama Siswa',
                            font: { weight: 'bold' }
                        },
                        grid: {
                            display: false
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeOutQuart'
                }
            }
        });
    },
    
    /**
     * Inisialisasi Pie Chart Laki-laki
     */
    initPieChartMale() {
        const ctx = document.getElementById('pieChartMale');
        if (!ctx) return;
        
        const data = this.getPieChartData('L');
        
        this.instances.pieMale = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Distribusi Kategori - Laki-laki',
                        font: { size: 16, weight: 'bold', family: 'Inter' },
                        padding: 20
                    },
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12 }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                return `${label}: ${value} siswa (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    },
    
    /**
     * Inisialisasi Pie Chart Perempuan
     */
    initPieChartFemale() {
        const ctx = document.getElementById('pieChartFemale');
        if (!ctx) return;
        
        const data = this.getPieChartData('P');
        
        this.instances.pieFemale = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Distribusi Kategori - Perempuan',
                        font: { size: 16, weight: 'bold', family: 'Inter' },
                        padding: 20
                    },
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12 }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                return `${label}: ${value} siswa (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%',
                animation: {
                    animateRotate: true,
                    duration: 1000
                }
            }
        });
    },
    
    /**
     * Mendapatkan data untuk Bar Chart berdasarkan gender
     * @param {string} gender 'L' atau 'P'
     */
    getBarChartData(gender) {
        const students = DataManager.getAll().filter(s => s.jenisKelamin === gender);
        const colors = gender === 'L' ? this.colors.male : this.colors.female;
        
        return {
            labels: students.map(s => s.nama.split(' ')[0]), // Nama depan saja
            datasets: [{
                label: 'Lebar Bahu (cm)',
                data: students.map(s => s.lebarBahu),
                backgroundColor: colors.primary,
                borderColor: colors.border,
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }]
        };
    },
    
    /**
     * Mendapatkan data untuk Pie Chart berdasarkan gender
     * @param {string} gender 'L' atau 'P'
     */
    getPieChartData(gender) {
        const students = DataManager.getAll().filter(s => s.jenisKelamin === gender);
        
        // Kategorikan data
        const categories = {
            'Sangat Sempit (<35cm)': 0,
            'Sempit (35-40cm)': 0,
            'Sedang (40-45cm)': 0,
            'Lebar (45-50cm)': 0,
            'Sangat Lebar (>50cm)': 0
        };
        
        students.forEach(s => {
            const val = s.lebarBahu;
            if (val < 35) categories['Sangat Sempit (<35cm)']++;
            else if (val <= 40) categories['Sempit (35-40cm)']++;
            else if (val <= 45) categories['Sedang (40-45cm)']++;
            else if (val <= 50) categories['Lebar (45-50cm)']++;
            else categories['Sangat Lebar (>50cm)']++;
        });
        
        // Filter kategori yang kosong
        const labels = Object.keys(categories).filter(k => categories[k] > 0);
        const data = labels.map(k => categories[k]);
        
        // Jika tidak ada data, tampilkan pesan
        if (labels.length === 0) {
            labels.push('Tidak ada data');
            data.push(1);
        }
        
        return {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: this.colors.secondary,
                borderWidth: 2,
                borderColor: '#fff',
                hoverOffset: 10
            }]
        };
    },
    
    /**
     * Update semua grafik
     */
    update() {
        if (this.instances.barMale) {
            this.instances.barMale.data = this.getBarChartData('L');
            this.instances.barMale.update();
        }
        if (this.instances.barFemale) {
            this.instances.barFemale.data = this.getBarChartData('P');
            this.instances.barFemale.update();
        }
        if (this.instances.pieMale) {
            this.instances.pieMale.data = this.getPieChartData('L');
            this.instances.pieMale.update();
        }
        if (this.instances.pieFemale) {
            this.instances.pieFemale.data = this.getPieChartData('P');
            this.instances.pieFemale.update();
        }
    },
    
    /**
     * Destroy semua instance (untuk cleanup)
     */
    destroy() {
        Object.keys(this.instances).forEach(key => {
            if (this.instances[key]) {
                this.instances[key].destroy();
                this.instances[key] = null;
            }
        });
    }
};