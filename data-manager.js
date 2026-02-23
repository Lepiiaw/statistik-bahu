/**
 * Data Manager Module
 * Menangani penyimpanan, pengambilan, dan manipulasi data di LocalStorage
 */

const DataManager = {
    STORAGE_KEY: 'shoulderStatisticsData',
    
    getAll() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            const parsed = data ? JSON.parse(data) : [];
            return this.sortByAbsen(parsed);
        } catch (error) {
            console.error('Error reading data:', error);
            return [];
        }
    },
    
    sortByAbsen(data) {
        return data.sort((a, b) => {
            const absenA = parseInt(a.absen) || 0;
            const absenB = parseInt(b.absen) || 0;
            return absenA - absenB;
        });
    },
    
    saveAll(data) {
        try {
            const sortedData = this.sortByAbsen(data);
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sortedData));
            return true;
        } catch (error) {
            console.error('Error saving data:', error);
            return false;
        }
    },
    
    add(student) {
        const data = this.getAll();
        student.id = Date.now();
        student.timestamp = new Date().toISOString();
        
        const existingIndex = data.findIndex(s => parseInt(s.absen) === parseInt(student.absen));
        
        if (existingIndex !== -1) {
            data[existingIndex] = { ...data[existingIndex], ...student };
        } else {
            data.push(student);
        }
        
        return this.saveAll(data);
    },
    
    update(index, newData) {
        const data = this.getAll();
        if (index >= 0 && index < data.length) {
            data[index] = { ...data[index], ...newData };
            return this.saveAll(data);
        }
        return false;
    },
    
    delete(index) {
        const data = this.getAll();
        if (index >= 0 && index < data.length) {
            data.splice(index, 1);
            return this.saveAll(data);
        }
        return false;
    },
    
    clearAll() {
        localStorage.removeItem(this.STORAGE_KEY);
        return true;
    },
    
    exportToFile() {
        const data = this.getAll();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `data-lebar-bahu-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        return true;
    },
    
    importFromFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const imported = JSON.parse(e.target.result);
                    if (Array.isArray(imported)) {
                        this.saveAll(imported);
                        resolve(this.getAll());
                    } else {
                        reject(new Error('Format file tidak valid'));
                    }
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(new Error('Gagal membaca file'));
            reader.readAsText(file);
        });
    },
    
    search(query) {
        const data = this.getAll();
        const lowerQuery = query.toLowerCase();
        return data.filter(student => 
            student.nama.toLowerCase().includes(lowerQuery) ||
            student.kelas.toLowerCase().includes(lowerQuery) ||
            student.absen.toString().includes(lowerQuery)
        );
    },
    
    getStats() {
        const data = this.getAll();
        const values = data.map(s => s.lebarBahu);
        return {
            total: data.length,
            values: values.sort((a, b) => a - b)
        };
    }
};