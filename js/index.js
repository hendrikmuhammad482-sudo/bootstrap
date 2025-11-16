const dataMobil = [
    'Ayla',
    'Calya',
    'Avanza',
    'Innova',
    'Fortuner',
    'Yaris',
    'Vios',
    'Rush',
    'Agya',
    'Sienta',
    'Land Cruiser',

]

console.log(dataMobil)
//document.writeln(dataMobil)


//TIPE DATA
const text = 'Hello Word' //STRING
console.log(text)

const number = 123456789 //NUMBER
console.log(number)

const dataBoolean = true //BOOLEAN
console.log(dataBoolean)

//ARITHMETIC OPERATOR
const hasil = 12/12
console.log(hasil)

const a = 30
const b = 50
const hasilPerhitungan = a + b
console.log(hasilPerhitungan)

const hasilperhitumgan2 = a - b
console.log(hasilperhitumgan2)

//PERBANDINGAN
const hasilLebihDari = 5 > 3
console.log(hasilLebihDari)

const hasilKurangDari = 5 < 3
console.log(hasilKurangDari)

const hasilSamaDengan = 5 == 5
console.log(hasilSamaDengan)

const hasilTidakSamaDengan = 5 != 5
console.log(hasilTidakSamaDengan)

const cekTipedata = 5 === '5'
console.log(cekTipedata)

//LOGIKA OPERATOR
const nilaiProject = 74
const nilaiLms = 76

const lulusProject = nilaiProject > 75
const lulusLms = nilaiLms > 75

const lulusSempurna = lulusProject && lulusLms
const lulusCukup = lulusProject || lulusLms

console.log('Lulus Sempurna: ',lulusSempurna)
console.log('Lulus Cukup', lulusCukup)


//CONDITIONAL IF ELSE
if(nilaiProject > 75){
   console.log('Lulus Project')
}else if(nilaiLms > 75){
    console.log('Lulus LMS')
}else{
    console.log('Tidak Lulus')
}

if (nilaiProject >= 75 && nilaiLms >= 75){
    console.log('Lulus Sempurna')
}else if(nilaiProject < 75 && nilaiLms >= 75){
    console.log('Lulus Lms saja')
}else if(nilaiProject >= 75 && nilaiLms < 75){
    console.log('Lulus Project saja')
}else{
    console.log('Tidak Lulus')
}

//Ternary Operator
const kelulusanSiswa = nilaiProject >= 75 && nilaiLms >= 75 ? 'lulus sempurna ' : nilaiProject < 75 && nilaiLms >= 75 ? 'lulus Lms saja' : nilaiProject >= 75 && nilaiLms < 75 ? 'lulus Project saja' : 'tidak lulus'
console.log(kelulusanSiswa)

//ARRAY METHODS
console.log(dataMobil[3]) //index ke-n
console.log(dataMobil.length) //panjang array
dataMobil.push('Supra') //menambah data di akhir array
console.log(dataMobil)

const dataMotor = [
    'Nmax',
    'Vario',
    'Beat',
    'Scoopy',
    'pcx',
]

const gabungKendaraan = dataMobil.concat(dataMotor) //menggabungkan 2 array
console.log(gabungKendaraan)


