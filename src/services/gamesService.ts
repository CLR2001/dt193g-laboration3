export interface Game {
  _id: string
  title: string
  developer: string
  release_year: number
  available_pc: boolean
  available_xbox: boolean
  available_ps: boolean
  available_nintendo: boolean
  createdAt: string
  updatedAt: string
}

export interface APIResponse<T> {
  success: boolean
  code: string
  message: string
  data?: T
}

export type NewGameInput = Omit<Game, '_id' | 'createdAt' | 'updatedAt'>

const API_BASE_URL = 'https://dt193g-laboration2.clr-server.com'

async function request<T = Game[]>(path: string, options?: RequestInit): Promise<APIResponse<T>> {
  const response = await fetch(`${API_BASE_URL}${path}`, options)
  const payload = (await response.json()) as APIResponse<T>

  if (!response.ok) {
    throw new Error([payload.code, payload.message].join(' - ') || 'Okänt API-fel')
  }

  console.log(payload)
  return payload
}

export const gamesService = {
  getAll: () =>
    request('/games', {
      headers: { 'Content-Type': 'application/json' },
      method: 'GET',
    }),

  create: (input: NewGameInput) => {
    if (!input.title) {
      throw new Error('Titel får inte vara tom.')
    }

    if (!input.developer) {
      throw new Error('Utvecklare får inte vara tom.')
    }

    if (!Number.isInteger(input.release_year) || input.release_year < 1950 || input.release_year > 2100) {
      throw new Error('Ogiltigt utgivningsår.')
    }

    const payload: NewGameInput = {
      title: input.title,
      developer: input.developer,
      release_year: input.release_year,
      available_pc: Boolean(input.available_pc),
      available_xbox: Boolean(input.available_xbox),
      available_ps: Boolean(input.available_ps),
      available_nintendo: Boolean(input.available_nintendo),
    }

    return request<Game>('/games', {
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  delete: (id: string) => {
    if (!id.trim()) {
      throw new Error('Ogiltigt spel-ID')
    }
    return request(`/games/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
  },
}
