// Import module
const express = require('express');

// Inisialisasi app
const app = express();
const port = 3000;

// Middleware untuk parsing JSON (bawaan express)
app.use(express.json());

// Data sementara (simulasi database)
let mahasiswa = [
  { id: 1, nama: 'Jepta Sembiring', nim: '2212345', jurusan: 'Informatika' },
  { id: 2, nama: 'Kristina Lestari', nim: '2212346', jurusan: 'Sistem Informasi' }
];

// ✅ ROUTES CRUD

// GET semua data
app.get('/api/mahasiswa', (req, res) => {
  res.json(mahasiswa);
});

// GET data berdasarkan ID
app.get('/api/mahasiswa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = mahasiswa.find(m => m.id === id);
  data ? res.json(data) : res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
});

// POST (tambah data)
app.post('/api/mahasiswa', (req, res) => {
  const { nama, nim, jurusan } = req.body;
  const newData = { id: mahasiswa.length + 1, nama, nim, jurusan };
  mahasiswa.push(newData);
  res.status(201).json(newData);
});

// PUT (update data)
app.put('/api/mahasiswa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, nim, jurusan } = req.body;
  const index = mahasiswa.findIndex(m => m.id === id);
  if (index !== -1) {
    mahasiswa[index] = { id, nama, nim, jurusan };
    res.json(mahasiswa[index]);
  } else {
    res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
  }
});

// DELETE (hapus data)
app.delete('/api/mahasiswa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  mahasiswa = mahasiswa.filter(m => m.id !== id);
  res.json({ message: 'Data berhasil dihapus' });
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
