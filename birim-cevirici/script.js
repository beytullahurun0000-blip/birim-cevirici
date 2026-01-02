const categorySelect = document.getElementById('category');
const inputUnitSelect = document.getElementById('inputUnit');
const outputUnitSelect = document.getElementById('outputUnit');
const inputValue = document.getElementById('inputValue');
const outputValue = document.getElementById('outputValue');
const convertBtn = document.getElementById('convertBtn');

// Birimler ve dönüşüm katsayıları (hepsi SI birimine göre)
const units = {
    length: {
        "Metre (m)": 1,
        "Kilometre (km)": 1000,
        "Santimetre (cm)": 0.01,
        "Milimetre (mm)": 0.001,
        "Mil (mil)": 1609.34,
        "Yarda (yd)": 0.9144,
        "Fit (ft)": 0.3048,
        "İnç (in)": 0.0254
    },
    weight: {
        "Gram (g)": 1,
        "Kilogram (kg)": 1000,
        "Miligram (mg)": 0.001,
        "Ton (t)": 1_000_000,
        "Pound (lb)": 453.592,
        "Ons (oz)": 28.3495
    },
    volume: {
        "Litre (L)": 1,
        "Mililitre (mL)": 0.001,
        "Metreküp (m³)": 1000,
        "Santimetreküp (cm³)": 0.001,
        "Galon (gal)": 3.78541,
        "Pint (pt)": 0.473176
    }
};

// Seçilen kategoriye göre birimleri güncelle
function updateUnits() {
    const selectedCategory = categorySelect.value;
    const unitList = units[selectedCategory];

    inputUnitSelect.innerHTML = '';
    outputUnitSelect.innerHTML = '';

    for (const unit in unitList) {
        const option1 = document.createElement('option');
        option1.value = unit;
        option1.textContent = unit;

        const option2 = option1.cloneNode(true);

        inputUnitSelect.appendChild(option1);
        outputUnitSelect.appendChild(option2);
    }
}

// Dönüşüm işlemi
function convert() {
    const selectedCategory = categorySelect.value;
    const inputUnit = inputUnitSelect.value;
    const outputUnit = outputUnitSelect.value;
    const value = parseFloat(inputValue.value);

    if (isNaN(value)) {
        outputValue.value = "Geçerli bir sayı girin!";
        return;
    }

    const inputToBase = units[selectedCategory][inputUnit];  // girdiyi baz birime çevir
    const outputToBase = units[selectedCategory][outputUnit]; // çıktı biriminin baz birimi

    // value * (inputUnit -> base) / (outputUnit -> base) 
    const converted = (value * inputToBase) / outputToBase;

    outputValue.value = converted.toFixed(5);
}

// Eventler
categorySelect.addEventListener('change', () => {
    updateUnits();
    inputValue.value = '';
    outputValue.value = '';
});

convertBtn.addEventListener('click', convert);

// Başlangıçta birimleri yükle
updateUnits();
