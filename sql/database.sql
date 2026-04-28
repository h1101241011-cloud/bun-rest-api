CREATE DATABASE IF NOT EXISTS kampus;
USE kampus;

-- Tabel jurusan (dibuat dulu karena mahasiswa butuh relasi ke sini)
CREATE TABLE IF NOT EXISTS jurusan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_jurusan VARCHAR(100)
);

-- Tabel mahasiswa dengan relasi ke jurusan
CREATE TABLE IF NOT EXISTS mahasiswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100),
  jurusan VARCHAR(100),
  angkatan INT,
  jurusan_id INT,
  CONSTRAINT fk_jurusan FOREIGN KEY (jurusan_id) REFERENCES jurusan(id)
);

-- Data awal jurusan
INSERT INTO jurusan (nama_jurusan) VALUES
  ('Sistem Informasi'),
  ('Informatika'),
  ('Teknik Komputer');

-- Data awal mahasiswa
INSERT INTO mahasiswa (nama, jurusan, angkatan, jurusan_id) VALUES
  ('Andi', 'Sistem Informasi', 2022, 1),
  ('Budi', 'Informatika', 2021, 2),
  ('Siti', 'Teknik Komputer', 2023, 3);