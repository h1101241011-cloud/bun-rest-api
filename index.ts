import { db } from "./db";

// Helper: response JSON
function json(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

Bun.serve({
  port: 3000,

  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;
    const method = req.method;

    try {

      // =============================================
      // MAHASISWA ENDPOINTS
      // =============================================

      // GET /mahasiswa — Ambil semua data mahasiswa
      if (method === "GET" && path === "/mahasiswa") {
        const [rows] = await db.query("SELECT * FROM mahasiswa");
        return json(rows);
      }

      // GET /mahasiswa/:id — Ambil satu data mahasiswa
      if (method === "GET" && path.match(/^\/mahasiswa\/\d+$/)) {
        const id = path.split("/")[2];
        const [rows]: any = await db.query(
          "SELECT * FROM mahasiswa WHERE id = ?",
          [id]
        );
        if (rows.length === 0) {
          return json({ message: "Data tidak ditemukan" }, 404);
        }
        return json(rows[0]);
      }

      // POST /mahasiswa — Tambah data mahasiswa
      if (method === "POST" && path === "/mahasiswa") {
        const body = await req.json();
        if (!body.nama || !body.jurusan || !body.angkatan) {
          return json({ message: "nama, jurusan, dan angkatan wajib diisi" }, 400);
        }
        await db.query(
          "INSERT INTO mahasiswa (nama, jurusan, angkatan, jurusan_id) VALUES (?, ?, ?, ?)",
          [body.nama, body.jurusan, body.angkatan, body.jurusan_id ?? null]
        );
        return json({ message: "Data mahasiswa berhasil ditambahkan" }, 201);
      }

      // PUT /mahasiswa/:id — Update data mahasiswa
      if (method === "PUT" && path.match(/^\/mahasiswa\/\d+$/)) {
        const id = path.split("/")[2];
        const body = await req.json();
        await db.query(
          "UPDATE mahasiswa SET nama = ?, jurusan = ?, angkatan = ?, jurusan_id = ? WHERE id = ?",
          [body.nama, body.jurusan, body.angkatan, body.jurusan_id ?? null, id]
        );
        return json({ message: "Data mahasiswa berhasil diupdate" });
      }

      // DELETE /mahasiswa/:id — Hapus data mahasiswa
      if (method === "DELETE" && path.match(/^\/mahasiswa\/\d+$/)) {
        const id = path.split("/")[2];
        await db.query("DELETE FROM mahasiswa WHERE id = ?", [id]);
        return json({ message: "Data mahasiswa berhasil dihapus" });
      }

      // =============================================
      // TUGAS 1: JURUSAN ENDPOINTS
      // =============================================

      // GET /jurusan — Ambil semua jurusan
      if (method === "GET" && path === "/jurusan") {
        const [rows] = await db.query("SELECT * FROM jurusan");
        return json(rows);
      }

      // GET /jurusan/:id — Ambil satu jurusan
      if (method === "GET" && path.match(/^\/jurusan\/\d+$/)) {
        const id = path.split("/")[2];
        const [rows]: any = await db.query(
          "SELECT * FROM jurusan WHERE id = ?",
          [id]
        );
        if (rows.length === 0) {
          return json({ message: "Jurusan tidak ditemukan" }, 404);
        }
        return json(rows[0]);
      }

      // POST /jurusan — Tambah jurusan
      if (method === "POST" && path === "/jurusan") {
        const body = await req.json();
        if (!body.nama_jurusan) {
          return json({ message: "nama_jurusan wajib diisi" }, 400);
        }
        await db.query(
          "INSERT INTO jurusan (nama_jurusan) VALUES (?)",
          [body.nama_jurusan]
        );
        return json({ message: "Jurusan berhasil ditambahkan" }, 201);
      }

      // PUT /jurusan/:id — Update jurusan
      if (method === "PUT" && path.match(/^\/jurusan\/\d+$/)) {
        const id = path.split("/")[2];
        const body = await req.json();
        await db.query(
          "UPDATE jurusan SET nama_jurusan = ? WHERE id = ?",
          [body.nama_jurusan, id]
        );
        return json({ message: "Jurusan berhasil diupdate" });
      }

      // DELETE /jurusan/:id — Hapus jurusan
      if (method === "DELETE" && path.match(/^\/jurusan\/\d+$/)) {
        const id = path.split("/")[2];
        await db.query("DELETE FROM jurusan WHERE id = ?", [id]);
        return json({ message: "Jurusan berhasil dihapus" });
      }

      // =============================================
      // TUGAS 3: JOIN mahasiswa + jurusan
      // GET /mahasiswa/jurusan — Tampilkan data join
      // =============================================
      if (method === "GET" && path === "/mahasiswa/jurusan") {
        const [rows] = await db.query(`
          SELECT
            mahasiswa.id,
            mahasiswa.nama,
            jurusan.nama_jurusan,
            mahasiswa.angkatan
          FROM mahasiswa
          JOIN jurusan ON mahasiswa.jurusan_id = jurusan.id
        `);
        return json(rows);
      }

      // =============================================
      // 404 - Route tidak ditemukan
      // =============================================
      return json({ message: "Endpoint tidak ditemukan" }, 404);

    } catch (error: any) {
      console.error("Error:", error.message);
      return json({ message: "Terjadi kesalahan server", error: error.message }, 500);
    }
  },
});

console.log("✅ REST API berjalan di http://localhost:3000");
console.log("");
console.log("Endpoint tersedia:");
console.log("  GET    /mahasiswa");
console.log("  GET    /mahasiswa/:id");
console.log("  POST   /mahasiswa");
console.log("  PUT    /mahasiswa/:id");
console.log("  DELETE /mahasiswa/:id");
console.log("  GET    /mahasiswa/jurusan  (JOIN)");
console.log("  GET    /jurusan");
console.log("  GET    /jurusan/:id");
console.log("  POST   /jurusan");
console.log("  PUT    /jurusan/:id");
console.log("  DELETE /jurusan/:id");