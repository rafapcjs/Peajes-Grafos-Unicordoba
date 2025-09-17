class TollSystem {
    constructor() {
        this.rates = {
            tipo1: 2000,
            tipo2: 3000,
            tipo3: 5000
        };
        
        this.colors = ['negro', 'azul', 'rojo', 'blanco'];
        this.types = ['tipo1', 'tipo2', 'tipo3'];
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const calculateBtn = document.getElementById('calcular-btn');
        calculateBtn.addEventListener('click', () => this.calculateAndSave());

        const randomBtn = document.getElementById('generar-random-btn');
        randomBtn.addEventListener('click', () => this.generateRandomVehicles());

        this.types.forEach(type => {
            this.colors.forEach(color => {
                const input = document.getElementById(`${type}-${color}`);
                input.addEventListener('input', () => this.validateInput(input));
            });
        });
    }

    validateInput(input) {
        const value = parseInt(input.value);
        if (value < 0 || isNaN(value)) {
            input.value = 0;
        }
    }

    getVehicleData() {
        const data = {};
        
        this.types.forEach(type => {
            data[type] = {};
            this.colors.forEach(color => {
                const input = document.getElementById(`${type}-${color}`);
                data[type][color] = parseInt(input.value) || 0;
            });
        });
        
        return data;
    }

    calculateTotals(vehicleData) {
        const results = {
            totalsByColor: { negro: 0, azul: 0, rojo: 0, blanco: 0 },
            totalsByType: {},
            revenueByType: {},
            totalVehicles: 0,
            totalRevenue: 0
        };

        this.types.forEach(type => {
            let typeTotal = 0;
            this.colors.forEach(color => {
                const count = vehicleData[type][color];
                typeTotal += count;
                results.totalsByColor[color] += count;
            });
            
            results.totalsByType[type] = typeTotal;
            results.revenueByType[type] = typeTotal * this.rates[type];
            results.totalVehicles += typeTotal;
            results.totalRevenue += results.revenueByType[type];
        });

        return results;
    }

    updateDisplay(vehicleData, results) {
        this.colors.forEach(color => {
            document.getElementById(`total-${color}`).textContent = results.totalsByColor[color];
        });

        this.types.forEach((type, index) => {
            document.getElementById(`count-${type}`).textContent = results.totalsByType[type];
            document.getElementById(`revenue-${type}`).textContent = 
                `$${results.revenueByType[type].toLocaleString()}`;
        });

        document.getElementById('total-vehiculos').textContent = results.totalVehicles;
        document.getElementById('total-recaudado').textContent = 
            `$${results.totalRevenue.toLocaleString()}`;
    }

    createJSONData(vehicleData, results) {
        return {
            vehiculos: {
                tipo1: {
                    color: {
                        negro: vehicleData.tipo1.negro,
                        azul: vehicleData.tipo1.azul,
                        rojo: vehicleData.tipo1.rojo,
                        blanco: vehicleData.tipo1.blanco
                    },
                    total_recaudado: results.revenueByType.tipo1
                },
                tipo2: {
                    color: {
                        negro: vehicleData.tipo2.negro,
                        azul: vehicleData.tipo2.azul,
                        rojo: vehicleData.tipo2.rojo,
                        blanco: vehicleData.tipo2.blanco
                    },
                    total_recaudado: results.revenueByType.tipo2
                },
                tipo3: {
                    color: {
                        negro: vehicleData.tipo3.negro,
                        azul: vehicleData.tipo3.azul,
                        rojo: vehicleData.tipo3.rojo,
                        blanco: vehicleData.tipo3.blanco
                    },
                    total_recaudado: results.revenueByType.tipo3
                },
                total_vehiculos: results.totalVehicles,
                total_recaudado: results.totalRevenue,
                fecha_calculo: new Date().toISOString()
            }
        };
    }

    saveToJSON(data) {
        try {
            // Crear array con los datos
            const dataArray = [data.vehiculos];
            
            // Crear contenido del archivo data.js
            const jsContent = `const data = ${JSON.stringify(dataArray, null, 2)};\n\nexport default data;`;
            
            const blob = new Blob([jsContent], { type: 'application/javascript' });
            const url = URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = `data.js`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            URL.revokeObjectURL(url);
            
            this.showStatus('Datos calculados y archivo data.js descargado exitosamente', 'success');
            
            localStorage.setItem('tollData', JSON.stringify(data));
            
        } catch (error) {
            console.error('Error al guardar data.js:', error);
            this.showStatus('Error al guardar el archivo data.js', 'error');
        }
    }

    showStatus(message, type = 'success') {
        const statusElement = document.getElementById('status-message');
        const statusSection = statusElement.parentElement;
        
        statusElement.textContent = message;
        
        statusSection.className = `status-section ${type}`;
        
        setTimeout(() => {
            statusSection.className = 'status-section';
            statusElement.textContent = 'Ingrese los datos y haga clic en "Calcular y Guardar"';
        }, 3000);
    }

    generateRandomVehicles() {
        // Generar números aleatorios entre 0 y 50 para cada tipo y color
        this.types.forEach(type => {
            this.colors.forEach(color => {
                const randomValue = Math.floor(Math.random() * 51); // 0 a 50
                const input = document.getElementById(`${type}-${color}`);
                input.value = randomValue;
            });
        });
        
        this.showStatus('Carros aleatorios generados exitosamente', 'success');
    }

    calculateAndSave() {
        try {
            const vehicleData = this.getVehicleData();
            const results = this.calculateTotals(vehicleData);
            
            this.updateDisplay(vehicleData, results);
            
            const jsonData = this.createJSONData(vehicleData, results);
            this.saveToJSON(jsonData);
            
        } catch (error) {
            console.error('Error en el cálculo:', error);
            this.showStatus('Error al procesar los datos', 'error');
        }
    }

    loadPreviousData() {
        try {
            const savedData = localStorage.getItem('tollData');
            if (savedData) {
                const data = JSON.parse(savedData);
                console.log('Datos previos encontrados:', data);
            }
        } catch (error) {
            console.error('Error al cargar datos previos:', error);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const tollSystem = new TollSystem();
    tollSystem.loadPreviousData();
});

window.addEventListener('beforeunload', (event) => {
    const inputs = document.querySelectorAll('input[type="number"]');
    const hasData = Array.from(inputs).some(input => parseInt(input.value) > 0);
    
    if (hasData) {
        const message = '¿Está seguro de que desea salir? Los datos no guardados se perderán.';
        event.returnValue = message;
        return message;
    }
});