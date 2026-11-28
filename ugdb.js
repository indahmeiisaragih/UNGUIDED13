const lampu = {
    nyalakan(data) {
        console.log(`${this.nama} menyalakan lampu di ${data}.`);
    }
};

const kamera = {
    rekam(data) {
        console.log(`${this.nama} merekam area ${data}.`);
    }
};

const speaker = {
    putarMusik(data) {
        console.log(`${this.nama} memutar musik ${data}.`);
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class SmartHub {
    constructor(nama) {
        this.nama = nama;
    }
}

class LampuPintar {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(SmartHub, lampu, kamera, speaker);
applyCapabilities(LampuPintar, lampu);

function jalankanTugas(perangkat, tugas, data) {
    if (typeof perangkat[tugas] !== "function") {
        throw new Error(`${perangkat.nama} tidak mendukung ${tugas}()`);
    }

    perangkat[tugas](data);
}

console.log("=== SMART HOME DEVICE ROUTER ===");

const smartHub = new SmartHub("SmartHub_3356");
const lampuPintar = new LampuPintar("Lampu_3356");

try {
    jalankanTugas(smartHub, "nyalakan", "Ruang Tamu");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(smartHub, "rekam", "Teras");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(lampuPintar, "nyalakan", "Ruang Tamu");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(lampuPintar, "rekam", "Teras");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(lampuPintar, "putarMusik", "Lagu Santai");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}