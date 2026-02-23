/**
 * Statistics Module
 * Menangani perhitungan Mean, Median, Modus, dan statistik lainnya
 */

const Statistics = {
    /**
     * Menghitung Mean (Rata-rata)
     * @param {Array} values Array nilai
     * @returns {Object} {value, formula, explanation}
     */
    calculateMean(values) {
        if (values.length === 0) {
            return { value: 0, formula: '-', explanation: 'Tidak ada data' };
        }
        
        const sum = values.reduce((a, b) => a + b, 0);
        const mean = sum / values.length;
        
        return {
            value: mean.toFixed(2),
            formula: `${sum.toFixed(1)} ÷ ${values.length}`,
            explanation: `Jumlah seluruh data (${sum.toFixed(1)}) dibagi banyak data (${values.length})`
        };
    },
    
    /**
     * Menghitung Median (Nilai Tengah)
     * @param {Array} values Array nilai (harus sudah terurut)
     * @returns {Object} {value, formula, explanation}
     */
    calculateMedian(values) {
        if (values.length === 0) {
            return { value: 0, formula: '-', explanation: 'Tidak ada data' };
        }
        
        const n = values.length;
        let median, formula, explanation;
        
        if (n % 2 === 0) {
            // Jumlah data genap
            const mid1 = values[n/2 - 1];
            const mid2 = values[n/2];
            median = (mid1 + mid2) / 2;
            formula = `(${mid1} + ${mid2}) ÷ 2`;
            explanation = `Rata-rata dua nilai tengah (data ke-${n/2} dan ke-${n/2 + 1}) karena jumlah data genap (${n})`;
        } else {
            // Jumlah data ganjil
            median = values[Math.floor(n/2)];
            formula = `Data ke-${Math.floor(n/2) + 1}`;
            explanation = `Nilai tengah pada posisi ke-${Math.floor(n/2) + 1} dari ${n} data`;
        }
        
        return {
            value: median.toFixed(2),
            formula: formula,
            explanation: explanation
        };
    },
    
    /**
     * Menghitung Modus (Nilai Terbanyak)
     * @param {Array} values Array nilai
     * @returns {Object} {value, formula, explanation}
     */
    calculateModus(values) {
        if (values.length === 0) {
            return { value: 'Tidak ada', formula: '-', explanation: 'Tidak ada data' };
        }
        
        const frequency = {};
        let maxFreq = 0;
        
        values.forEach(v => {
            frequency[v] = (frequency[v] || 0) + 1;
            maxFreq = Math.max(maxFreq, frequency[v]);
        });
        
        // Jika semua frekuensi sama (tidak ada modus)
        if (maxFreq === 1) {
            return {
                value: 'Tidak ada',
                formula: 'f = 1',
                explanation: 'Semua data muncul hanya 1 kali (tidak ada yang berulang)'
            };
        }
        
        // Cari nilai dengan frekuensi tertinggi
        const modusValues = [];
        for (let key in frequency) {
            if (frequency[key] === maxFreq) {
                modusValues.push(parseFloat(key));
            }
        }
        
        return {
            value: modusValues.join(', ') + ' cm',
            formula: `f = ${maxFreq}`,
            explanation: `Nilai ${modusValues.join(' dan ')} muncul ${maxFreq} kali (frekuensi tertinggi)`
        };
    },
    
    /**
     * Menghitung Range (Jangkauan)
     * @param {Array} values Array nilai
     */
    calculateRange(values) {
        if (values.length === 0) return 0;
        return Math.max(...values) - Math.min(...values);
    },
    
    /**
     * Menghitung Standar Deviasi (Simpangan Baku)
     * @param {Array} values Array nilai
     */
    calculateStdDev(values) {
        if (values.length === 0) return 0;
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
        return Math.sqrt(variance).toFixed(2);
    },
    
    /**
     * Mendapatkan distribusi frekuensi
     * @param {Array} values Array nilai
     * @param {number} intervals Jumlah interval (default 4)
     */
    getDistribution(values, intervals = 4) {
        if (values.length === 0) return [];
        
        const min = Math.min(...values);
        const max = Math.max(...values);
        const range = max - min;
        const intervalSize = range / intervals;
        
        const distribution = [];
        for (let i = 0; i < intervals; i++) {
            const start = min + (i * intervalSize);
            const end = min + ((i + 1) * intervalSize);
            const count = values.filter(v => v >= start && v < end).length;
            distribution.push({
                range: `${start.toFixed(1)} - ${end.toFixed(1)}`,
                count: count,
                start: start,
                end: end
            });
        }
        
        return distribution;
    },
    
    /**
     * Update tampilan statistik di DOM
     */
    updateDisplay() {
        const stats = DataManager.getStats();
        const values = stats.values;
        
        // Hitung statistik
        const mean = this.calculateMean(values);
        const median = this.calculateMedian(values);
        const modus = this.calculateModus(values);
        
        // Update DOM
        document.getElementById('meanValue').textContent = mean.value + ' cm';
        document.getElementById('meanFormula').textContent = `${mean.formula} = ${mean.value}`;
        
        document.getElementById('medianValue').textContent = median.value + ' cm';
        document.getElementById('medianFormula').textContent = median.formula;
        
        document.getElementById('modusValue').textContent = modus.value;
        document.getElementById('modusFormula').textContent = modus.explanation;
        
        // Return untuk digunakan modul lain
        return { mean, median, modus, values };
    }
};