<div align="center">

# 🚗 Sistema de Cálculo de Peajes 🛣️

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()

*Sistema web moderno para el cálculo y gestión de peajes por tipo de vehículo y color*

🎲 **Generación Aleatoria** • 📊 **Cálculos Automáticos** • 💾 **Exportación JavaScript** • 📱 **Responsive Design**

</div>

---

## 📋 Descripción

> 🚀 **Sistema web intuitivo** para el cálculo y gestión de peajes por tipo de vehículo y color, con funcionalidad de generación aleatoria de datos y exportación a archivo JavaScript.

## 🔄 Diagrama de Flujo de Datos (DFD)

<div align="center">

*Visualización completa del flujo de información en el sistema*

</div>

```mermaid
flowchart TD
    A[Usuario] --> B{Acción}
    B -->|Generar Aleatorio| C[Generar Carros Aleatorios]
    B -->|Entrada Manual| D[Entrada Manual de Datos]
    
    C --> E[Números Aleatorios 0-50]
    E --> F[Llenar Campos de Entrada]
    
    D --> G[Campos de Entrada]
    F --> G
    
    G --> H[Datos por Tipo y Color]
    H --> I[Validación de Entrada]
    I --> J[Datos Validados]
    
    J --> K[Calcular y Guardar]
    K --> L[Procesar Datos]
    
    L --> M[Calcular Totales por Color]
    L --> N[Calcular Totales por Tipo]
    L --> O[Calcular Recaudación]
    
    M --> P[Actualizar Interfaz]
    N --> P
    O --> P
    
    L --> Q[Crear Estructura JSON]
    Q --> R[Convertir a Array JavaScript]
    R --> S[Generar Archivo data.js]
    S --> T[Descargar Archivo]
    
    P --> U[Mostrar Resultados]
    T --> V[Guardar en LocalStorage]
    
    U --> W[Usuario ve Resultados]
    V --> X[Datos Persistidos]
```

---

## 🏗️ Arquitectura del Sistema

### 🎭 Entidades Externas

| Entidad | Descripción | Interacciones |
|---------|-------------|---------------|
| 👤 **Usuario** | Actor principal del sistema | Ingresa datos, genera aleatorios, descarga archivos |

### ⚙️ Procesos Principales

#### 🎲 P1: Generar Carros Aleatorios
> **🔹 Entrada:** Solicitud del usuario  
> **🔹 Proceso:** Genera números aleatorios entre 0-50 para cada tipo y color  
> **🔹 Salida:** Campos de entrada poblados automáticamente

#### ✅ P2: Validar Entrada
> **🔹 Entrada:** Datos ingresados por el usuario  
> **🔹 Proceso:** Valida que los valores sean números positivos  
> **🔹 Salida:** Datos validados

#### 🧮 P3: Calcular Totales
> **🔹 Entrada:** Datos validados de vehículos  
> **🔹 Proceso:**  
> - ➕ Suma vehículos por color  
> - ➕ Suma vehículos por tipo  
> - 💰 Calcula recaudación (cantidad × tarifa)  
> **🔹 Salida:** Totales calculados

#### 🖥️ P4: Actualizar Interfaz
> **🔹 Entrada:** Totales calculados  
> **🔹 Proceso:** Actualiza tablas y elementos de la interfaz  
> **🔹 Salida:** Interfaz actualizada

#### 📁 P5: Generar Archivo data.js
> **🔹 Entrada:** Datos procesados  
> **🔹 Proceso:**  
> - 🔧 Crea estructura JSON  
> - 🔄 Convierte a array JavaScript  
> - 📤 Genera contenido del archivo con export  
> **🔹 Salida:** Archivo data.js descargado

### 💾 Almacenes de Datos

#### 🌐 D1: Campos de Entrada (DOM)
> 📝 Almacena temporalmente los valores ingresados por tipo y color  
> 🏗️ **Estructura:** `tipo[1-3]-[negro|azul|rojo|blanco]`

#### 🗄️ D2: LocalStorage
> 💾 Persiste los últimos datos calculados  
> 🔑 **Clave:** `tollData`  
> 📄 **Formato:** JSON string

#### 📋 D3: Archivo data.js
> 📁 Archivo JavaScript exportable con los datos  
> 📊 **Formato:** Array con estructura de vehículos

### 🌊 Flujos de Datos

#### 📥 Entrada de Datos
| Tipo | Descripción | Icono |
|------|-------------|-------|
| **Manual** | Usuario ingresa cantidades específicas | ✏️ |
| **Aleatoria** | Sistema genera valores automáticamente | 🎲 |

#### ⚡ Procesamiento
| Etapa | Descripción | Icono |
|-------|-------------|-------|
| **Validación** | Verificación de tipos y rangos | ✅ |
| **Cálculo** | Operaciones matemáticas para totales y recaudación | 🧮 |
| **Formateo** | Preparación de datos para visualización y exportación | 🎨 |

#### 📤 Salida de Datos
| Tipo | Descripción | Icono |
|------|-------------|-------|
| **Visual** | Actualización de tablas en la interfaz | 🖥️ |
| **Archivo** | Descarga de data.js | 📁 |
| **Persistencia** | Guardado en LocalStorage | 💾 |

---

## 💰 Tarifas del Sistema

<div align="center">

| 🚗 Tipo de Vehículo | 💵 Tarifa | 📊 Categoría |
|---------------------|-----------|-------------|
| **Tipo 1** | `$2,000` | 🟢 Básico |
| **Tipo 2** | `$3,000` | 🟡 Intermedio |
| **Tipo 3** | `$5,000` | 🔴 Premium |

</div>

## 🎨 Colores Soportados

<div align="center">

| Color | Código | Representación |
|-------|--------|----------------|
| **Negro** | `#000000` | ⚫ |
| **Azul** | `#0066CC` | 🔵 |
| **Rojo** | `#CC0000` | 🔴 |
| **Blanco** | `#FFFFFF` | ⚪ |

</div>

---

## 🛠️ Stack Tecnológico

<div align="center">

| Tecnología | Versión | Uso | Badge |
|------------|---------|-----|-------|
| **HTML5** | Latest | Estructura | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) |
| **CSS3** | Latest | Estilos y animaciones | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) |
| **JavaScript** | ES6+ | Lógica y funcionalidad | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) |
| **Mermaid** | Latest | Diagramas | ![Mermaid](https://img.shields.io/badge/Mermaid-FF3670?style=flat-square&logo=mermaid&logoColor=white) |

### 🔧 APIs y Características Utilizadas
- 🏗️ **Clases ES6+** - Programación orientada a objetos
- 💾 **LocalStorage** - Persistencia de datos
- 📁 **Blob API** - Generación de archivos
- 🎨 **CSS Grid & Flexbox** - Layout responsive
- 🌈 **CSS Gradients** - Efectos visuales

</div>

---

## ✨ Funcionalidades

<div align="center">

### 🎯 Características Principales

</div>

| Funcionalidad | Estado | Descripción | Icono |
|---------------|--------|-------------|-------|
| **Entrada Manual** | ✅ | Datos por tipo y color | ✏️ |
| **Generación Aleatoria** | ✅ | Vehículos automáticos | 🎲 |
| **Cálculos Automáticos** | ✅ | Totales y recaudación | 🧮 |
| **Validación de Datos** | ✅ | Entrada segura | ✅ |
| **Interfaz Responsive** | ✅ | Diseño moderno | 📱 |
| **Exportación JavaScript** | ✅ | Archivo data.js | 📁 |
| **Persistencia Local** | ✅ | LocalStorage | 💾 |
| **Feedback Visual** | ✅ | Notificaciones | 🔔 |

<div align="center">

### 🚀 Próximas Características

| Funcionalidad | Estado | Prioridad |
|---------------|--------|-----------|
| **Modo Oscuro** | 🔄 | Alta |
| **Exportar PDF** | 📋 | Media |
| **Historial** | 📋 | Media |
| **API REST** | 📋 | Baja |

</div>  

---

## 🚀 Guía de Uso

<div align="center">

### 📖 Instrucciones Paso a Paso

</div>

| Paso | Acción | Descripción | Icono |
|------|--------|-------------|-------|
| **1** | 🎲 **Generar Aleatorio** | Clic en "Generar Carros Aleatorios" | 🎯 |
| **2** | ✏️ **Entrada Manual** | Completar campos por tipo y color | 📝 |
| **3** | 🧮 **Calcular** | Clic en "Calcular y Guardar" | ⚡ |
| **4** | 📊 **Revisar** | Ver tablas de totales y recaudación | 👀 |
| **5** | 📁 **Descargar** | Archivo data.js se descarga automáticamente | ⬇️ |

<div align="center">

---

### 🎉 ¡Listo para usar!

**Desarrollado con ❤️ para la gestión eficiente de peajes**

[![Abrir en Navegador](https://img.shields.io/badge/Abrir-En_Navegador-blue?style=for-the-badge&logo=google-chrome&logoColor=white)](index.html)

---

*© 2024 Sistema de Cálculo de Peajes - Todos los derechos reservados*

</div>