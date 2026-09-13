// Geliştirmede boş kalır ve Vite proxy'si /api isteklerini yerel API'ye yönlendirir.
// Production build'de .env.production içindeki VITE_API_URL kullanılır.
const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')

export async function getObjectives(signal) {
  const response = await fetch(`${API_URL}/api/objectives`, { signal })

  if (!response.ok) {
    throw new Error(`Hedefler alınamadı (HTTP ${response.status})`)
  }

  return response.json()
}
