// lib/memory.ts
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'

// Struktur data yang disimpan
type ChatHistory = {
  role: 'user' | 'assistant'
  text: string
  date: string
}

type Data = {
  history: ChatHistory[]
}

// Buat adapter ke file memory.json (lokasinya di root project)
const adapter = new JSONFile<Data>('memory.json')
const db = new Low<Data>(adapter, { history: [] })

// Load isi database (supaya bisa diakses)
export async function loadMemory() {
  await db.read()
  return db.data.history
}

// Simpan pesan baru
export async function saveMemory(role: 'user' | 'assistant', message: string) {
  await db.read()
  db.data.history.push({
    role,
    text: message,
    date: new Date().toISOString()
  })
  await db.write()
}