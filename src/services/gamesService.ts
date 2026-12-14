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
export type UpdateGameInput = Partial<NewGameInput>

const API_BASE_URL = 'https://dt193g-laboration2.clr-server.com'

async function request<T = Game[]>(path: string, options?: RequestInit): Promise<APIResponse<T>> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })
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
      method: 'GET',
    }),

  getGameByID: (id: string) =>
    request<Game>(`/games/${id}`, {
      method: 'GET',
    }),
}
