# Dokumentasi Nodes / Cara AI Agent Berjalan

Proyek: **saraga_wisata** (Next.js 16 + shadcn/ui)
Tanggal: 12/11/2026
Status: **Pedoman & template** (belum ada implementasi AI agent di codebase saat ini)

---

## 1. Pendahuluan

Dokumen ini adalah pedoman untuk tim pengembang terkait **nodes / struktur node** dan **alur kerja AI agent** dalam proyek saraga_wisata. Tujuannya adalah agar semua anggota tim memiliki pemahaman yang sama mengenai bagaimana AI agent dirancang, berjalan, dan apa batasan keamanannya.

> **Catatan penting:** Saat ini codebase belum mengimplementasikan AI agent (tidak ada OpenAI, Anthropic, LangChain, Vercel AI, dll). Dokumen ini bertindak sebagai **template siap implementasi**. Saat ada implementasi agent, dokumentasi ini harus diperbarui agar sesuai dengan kode nyata.

---

## 2. Nodes / Cara AI Agent Berjalan

### 2.1 Apa itu Node?

Sebuah **node** adalah unit dasar dalam alur kerja AI agent. Setiap node menerima input, memprosesnya (biasanya dengan memanggil LLM atau tool), lalu menghasilkan output yang diteruskan ke node berikutnya atau kepada pengguna.

### 2.2 Struktur Umum Setiap Node

Setiap node harus memiliki komponen berikut:

| Komponen | Deskripsi |
|----------|-----------|
| **Input** | Data yang masuk ke node (pertanyaan pengguna, hasil node sebelumnya, context sesi, dll). |
| **Processing** | Logika pemrosesan, biasanya pemanggilan LLM dengan prompt sistem, atau pemanggilan eksternal/tool. |
| **Output** | Hasil yang dihasilkan node (jawaban, data terstruktur, atau pemicu node berikutnya). |
| **Memory / State** | Informasi yang disimpan sementara untuk konteks percakapan atau alur multi-step. |
| **Error Handling** | Penanganan jika node gagal (retry, fallback, atau memberitahukan pengguna). |

### 2.3 Alur Kerja (Flow) AI Agent

Berikut adalah alur umum dari node satu ke node lain:

```
[User Input]
      │
      ▼
┌─────────────┐
│ Node 1:     │──► Terima input dari pengguna
│ Intent      │    & klasifikasi niat (booking, info, tiket, dll)
│ Detection   │
└─────────────┘
      │
      ▼
┌─────────────┐
│ Node 2:     │──► Ambil data yang diperlukan (rute, jadwal, harga, dll)
│ Data        │    dari database / API eksternal
│ Retrieval   │
└─────────────┘
      │
      ▼
┌─────────────┐
│ Node 3:     │──► Susun jawaban / saran menggunakan LLM
│ Response    │    berdasarkan data yang didapat
│ Generation  │
└─────────────┘
      │
      ▼
[Output ke User]
      │
      ▼
┌─────────────┐
│ Node 4:     │──► Simpan riwayat percakapan & status booking
│ Memory      │    ke database (jika diperlukan)
│ Update      │
└─────────────┘
```

### 2.4 Contoh Implementasi Node (TypeScript)

Berikut adalah template sederhana untuk satu node dalam proyek Next.js:

```typescript
// app/api/agent/nodes/intent-detection/route.ts
import { NextResponse } from "next/server";

interface IntentDetectionInput {
  userMessage: string;
  sessionId: string;
}

interface IntentDetectionOutput {
  intent: "booking" | "inquiry" | "ticket" | "unknown";
  confidence: number;
  entities: Record<string, string>;
}

export async function POST(req: Request) {
  const { userMessage, sessionId }: IntentDetectionInput = await req.json();

  try {
    const response = await fetch("https://api.example.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.AGENT_LLM_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Anda adalah deteksi niat untuk layanan transportasi wisata. " +
                     "Balas hanya dalam JSON: {intent, confidence, entities}.",
          },
          { role: "user", content: userMessage },
        ],
      }),
    });

    const data = await response.json();

    const output: IntentDetectionOutput = {
      intent: data.intent ?? "unknown",
      confidence: data.confidence ?? 0,
      entities: data.entities ?? {},
    };

    return NextResponse.json(output);
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mendeteksi niat", detail: String(error) },
      { status: 500 }
    );
  }
}
```

> **Catatan:** Kode di atas hanya contoh struktur. Jangan ever-codemasukkan API key atau secret langsung di dalam kode — gunakan environment variable (`.env`) dan pastikan `.env` sudah terdaftar di `.gitignore`.

---

## 3. Hindari Hal yang Sensitive

Untuk menjaga keamanan proyek, tim **WAJIB** menghindari hal-hal berikut saat menulis kode dan melakukan commit:

### 3.1 Apa yang TIDAK BOLEH dicommit / ditulis di kode

| Item Sensitive | Alasan | Alternatif yang Aman |
|----------------|--------|---------------------|
| API Key / Secret Key | Bisa disalahgunakan untuk mengakses layanan berbayar | Gunakan `process.env.NAMA_VARIABEL` di `.env` |
| Database Connection String | Mengandung kredensial database | Gunakan `DATABASE_URL` di `.env` |
| Password / Token | Akses langsung ke sistem | Simpan di secrets manager / environment variable |
| PII Pelanggan (nama, telepon, alamat, email) | Melanggar privasi & perlindungan data | Gunakan placeholder / data dummy untuk development |
| File kunci `*.pem`, `*.key`, `*.crt` | Akses langsung ke server / enkripsi | Simpan di tempat penyimpanan aman, bukan repo |
| Log yang mencetak data sensitif | Bisa bocor melalui log server | Maskir data sensitif sebelum dicatat |

### 3.2 File yang sudah diatur di `.gitignore`

Berikut file dan direktori yang **tidak boleh** di-commit (sudah tercantum di `.gitignore`):

```
/node_modules
/.next/
/out/
/build/
.env*
*.pem
*.log
```

> **Catatan:** Jika Anda perlu menambahkan file sensitive baru, update `.gitignore` terlebih dahulu sebelum melakukan commit.

### 3.3 Checklist Sebelum Commit (Keamanan)

- [ ] Tidak ada hardcoded API key / secret di dalam kode
- [ ] Tidak ada file `.env` yang di-commit
- [ ] Tidak ada file `*.pem`, `*.key`, `*.crt`
- [ ] Tidak ada data PII pelanggan asli dalam kode atau commit message
- [ ] Semua secret menggunakan environment variable

---

## 4. Konvensi Penamaan Commit

Commit harus jelas, ringkas, dan sesuai dengan isi perubahan. Gunakan format **Conventional Commits** yang disesuaikan untuk proyek ini:

### 4.1 Format Commit

```
<type>: <deskripsi singkat perubahan>
```

### 4.2 Tipe Commit yang Diizinkan

| Tipe | Kegunaan | Contoh |
|------|----------|--------|
| `feat` | Fitur baru | `feat: tambah halaman booking online` |
| `fix` | Perbaikan bug | `fix: perbaiki validasi form tanggal keberangkatan` |
| `docs` | Dokumentasi | `docs: buat dokumen nodes AI agent` |
| `style` | Perubahan formatting tanpa mengubah logika | `style: rapihkan indentation di page.tsx` |
| `refactor` | Restrukturisasi kode tanpa mengubah perilaku | `refactor: pisahkan komponen SearchBox` |
| `chore` | Tugas pemeliharaan (dependency, config, dll) | `chore: update dependency shadcn/ui` |

### 4.3 Contoh Commit yang BENAR vs SALAH

Berdasarkan riwayat git yang ada, berikut adalah perbandingan:

| ✅ BENAR | ❌ SALAH | Alasan |
|----------|----------|--------|
| `feat: tambah halaman booking` | `aploud pertama` | Tidak jelas, ada typo |
| `fix: perbaiki typo description` | `fix : decription` | Spasi di sekitar colon, typo |
| `docs: buat dokumentasi nodes AI agent` | `tambah deskripsi barang` | Tidak relevan dengan isi |
| `feat: integrasi node intent detection` | `perbaiki NAMA` | Tidak spesifik, huruf besar semua |

### 4.4 Aturan Penamaan Commit

1. Gunakan huruf kecil untuk `type` dan deskripsi (kecuali proper noun).
2. Gunakan bahasa Indonesia yang mudah dipahami.
3. Jangan gabungkan perubahan yang tidak terkait dalam satu commit.
4. Deskripsi harus mencerminkan isi perubahan secara akurat.
5. Jangan menuliskan informasi sensitive dalam commit message.

### 4.5 Checklist Sebelum Commit (Penamaan)

- [ ] Format: `<type>: <deskripsi>`
- [ ] `type` adalah salah satu dari: feat, fix, docs, style, refactor, chore
- [ ] Deskripsi sesuai dengan isi perubahan yang dilakukan
- [ ] Tidak ada informasi sensitive dalam commit message
- [ ] Tidak ada typo dalam commit message

---

## 5. Catatan per Section (Notes)

| Section | Catatan |
|---------|---------|
| **1. Pendahuluan** | Dokumen ini adalah pedoman awal. Akan diperbarui saat implementasi AI agent dimulai. |
| **2. Nodes / Cara AI Agent Berjalan** | Karena belum ada implementasi agent, struktur node ditulis sebagai template. Kode contoh menggunakan TypeScript dan fetch API — ganti dengan library/pilihan sesuai kebutuhan tim (Vercel AI SDK, LangChain, dll). |
| **3. Hindari Hal yang Sensitive** | `.gitignore` sudah mencakup `.env*`, `*.pem`, dan `node_modules`. Pastikan tidak ada file sensitive baru yang terlewat sebelum commit. |
| **4. Konvensi Penamaan Commit** | Riwayat git saat ini belum konsisten (ada typo, tidak jelas). Konvensi di atas harus diterapkan untuk semua commit **baru** mulai dari sekarang. |
| **5. Catatan per Section** | Setiap section di atas memiliki catatan khusus agar tim memahami batasan dan asumsi yang digunakan. |

---

## 6. Checklist Sebelum Commit

Sebelum menjalankan `git commit`, pastikan semua poin berikut terpenuhi:

- [ ] Kode telah melalui pengecekan lint / typecheck (`npm run lint`, `npm run typecheck`)
- [ ] Tidak ada file sensitive yang dicommit (lihat section 3)
- [ ] Commit message mengikuti format `<type>: <deskripsi>` (lihat section 4)
- [ ] Deskripsi commit sesuai dengan isi perubahan
- [ ] Dokumentasi (jika diperlukan) sudah diperbarui

---

## 7. Referensi

- `.gitignore` — daftar file dan direktori yang tidak boleh di-commit
- `package.json` — dependency proyek (Next.js 16, React 19, TypeScript)
- `AGENTS.md` — peringatan versi Next.js dan konvensi pengembangan

---

*Dokumen ini dibuat sebagai pedoman untuk tim pengembang saraga_wisata. Silakan diperbarui seiring dengan perkembangan proyek.*