// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js"
import {
    getFirestore,
    collection,
    getDocs,
    addDoc,
    deleteDoc,
    updateDoc,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js"

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
    apiKey: "AIzaSyAMYR89DaWshLi9Q3DzlOfd6-zERrlk-Dg",
    authDomain: "ic2025-4d32e.firebaseapp.com",
    projectId: "ic2025-4d32e",
    storageBucket: "ic2025-4d32e.firebasestorage.app",
    messagingSenderId: "614606671675",
    appId: "1:614606671675:web:a92cc69855fb3d7568f11e"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const tanamanCollection = collection(db, "tanaman")

//fungsi untuk menampilkan daftar tanaman
export async function daftarTanaman() {

    // ambil snapshot data dari koleksi tanaman
    const snapshot = await getDocs(tanamanCollection)

    // ambil elemen tabel data
    const tabel = document.getElementById('tabelData')

    // kosongkan isi tabel nya
    tabel.innerHTML = ""

    // loop setiap dokumen dalam snapshot
    snapshot.forEach((doc) => {
        // variabel untuk menyimpan data
        const data = doc.data()
        const id = doc.id

        // buat elemen baris baru
        const baris = document.createElement("tr")

        // buat elemen kolom untuk nomor urut
        const nomorUrut = document.createElement("td")
        nomorUrut.textContent = tabel.rows.length + 1

        // buat elemen kolom untuk nama tanaman
        const namaTanaman = document.createElement("td")
        namaTanaman.textContent = data.namaTanaman

        // buat elemen untuk kolom warna
        const warna = document.createElement("td")
        warna.textContent = data.warna

        // buat elemen untuk kolom jenis
        const jenis = document.createElement("td")
        jenis.textContent = data.jenis

        // buat elemen kolom untuk aksi
        const kolomAksi = document.createElement('td')

        // tombol edit
        const tombolEdit = document.createElement('a')
        tombolEdit.textContent = 'Edit'
        tombolEdit.href = 'edit.html?id=' + id
        tombolEdit.className = 'button edit'

        // tombol hapus
        const tombolHapus = document.createElement('button')
        tombolHapus.textContent = 'Hapus'
        tombolHapus.className = 'button delete'
        tombolHapus.onclick = async () => {
            await hapusTanaman(id)
        }

        // tambahkan elemen ke dalam kolom aksi
        kolomAksi.appendChild(tombolEdit)
        kolomAksi.appendChild(tombolHapus)

        // tambahkan kolom ke dalam baris
        baris.appendChild(nomorUrut)
        baris.appendChild(namaTanaman)
        baris.appendChild(warna)
        baris.appendChild(jenis)
        baris.appendChild(kolomAksi)

        // tambahkan baris ke dalam tabel
        tabel.appendChild(baris)

    })
}

// fungsi untuk menambahkan tanaman baru
export async function tambahTanaman() {
    // ambil nilai dari form
    const namaTanaman = document.getElementById('namaTanaman').value
    const warna = document.getElementById('warna').value
    const jenis = document.getElementById('jenis').value

    // tambahkan data ke firestore
    await addDoc(tanamanCollection, {
        namaTanaman: namaTanaman,
        warna: warna,
        jenis: jenis,
    })

    // alihkan ke halaman daftar tanaman
    window.location.href = 'daftar.html'
}

// fungsi untuk mengambil data tanaman bedasarkan id
// agar data ditampilkan di form ubah
export async function ambildataTanaman(id) {
  const docRef = doc(db, "tanaman", id)
  const docSnap = await getDoc(docRef)

  return await docSnap.data()
}

// fungsi untuk mengubah data tanaman
export async function ubahdataTanaman(id, namaTanaman, warna, jenis) {
  // mengubah data di firestore
  await updateDoc(doc(db, "tanaman", id), {
    namaTanaman: namaTanaman,
    warna: warna,
    jenis: jenis,
  })
  // alihkan ke halaman daftar tanaman
  window.location.href = 'daftar.html'
}

export async function hapusTanaman(id) {
  await deleteDoc(doc(db, "tanaman", id))
  alert("yakin ingin menghapus data ini?")
  daftarTanaman()
}
