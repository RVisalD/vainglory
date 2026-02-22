export type Hero = {
  name: string
  role: "Lane" | "Jungle" | "Roam"
  picture: string | null
}

export type Team ={
    lane: string
    jungle: string
    roam: string
}

const baseHeroes = [
  // ================= LANE =================
  { name: "Adagio", role: "Lane" as const },
  { name: "Alpha", role: "Lane" as const },
  { name: "Amael", role: "Lane" as const },
  { name: "Anka", role: "Lane" as const },
  { name: "Baptiste", role: "Lane" as const },
  { name: "Baron", role: "Lane" as const },
  { name: "Blackfeather", role: "Lane" as const },
  { name: "Caine", role: "Lane" as const },
  { name: "Celeste", role: "Lane" as const },
  { name: "Gwen", role: "Lane" as const },
  { name: "Idris", role: "Lane" as const },
  { name: "Ishtar", role: "Lane" as const },
  { name: "Joule", role: "Lane" as const },
  { name: "Karas", role: "Lane" as const },
  { name: "Kensei", role: "Lane" as const },
  { name: "Kestrel", role: "Lane" as const },
  { name: "Kinetic", role: "Lane" as const },
  { name: "Leo", role: "Lane" as const },
  { name: "Magnus", role: "Lane" as const },
  { name: "Malene", role: "Lane" as const },
  { name: "Miho", role: "Lane" as const },
  { name: "Petal", role: "Lane" as const },
  { name: "Reim", role: "Lane" as const },
  { name: "Ringo", role: "Lane" as const },
  { name: "Samuel", role: "Lane" as const },
  { name: "SAW", role: "Lane" as const },
  { name: "Shin", role: "Lane" as const },
  { name: "Silvernail", role: "Lane" as const },
  { name: "Skaarf", role: "Lane" as const },
  { name: "Skye", role: "Lane" as const },
  { name: "Varya", role: "Lane" as const },
  { name: "Viola", role: "Lane" as const },
  { name: "Vox", role: "Lane" as const },
  { name: "Warhawk", role: "Lane" as const },

  // ================= JUNGLE =================
  { name: "Glaive", role: "Jungle" as const },
  { name: "Grumpjaw", role: "Jungle" as const },
  { name: "Inara", role: "Jungle" as const },
  { name: "Koshka", role: "Jungle" as const },
  { name: "Krul", role: "Jungle" as const },
  { name: "Ozo", role: "Jungle" as const },
  { name: "Reza", role: "Jungle" as const },
  { name: "Rona", role: "Jungle" as const },
  { name: "San Feng", role: "Jungle" as const },
  { name: "Taka", role: "Jungle" as const },
  { name: "Tony", role: "Jungle" as const },
  { name: "Ylva", role: "Jungle" as const },

  // ================= ROAM =================
  { name: "Ardan", role: "Roam" as const },
  { name: "Catherine", role: "Roam" as const },
  { name: "Churnwalker", role: "Roam" as const },
  { name: "Flicker", role: "Roam" as const },
  { name: "Fortress", role: "Roam" as const },
  { name: "Grace", role: "Roam" as const },
  { name: "Lance", role: "Roam" as const },
  { name: "Lorelai", role: "Roam" as const },
  { name: "Lyra", role: "Roam" as const },
  { name: "Phinn", role: "Roam" as const },
  { name: "Yates", role: "Roam" as const }
]

export const heroes: Hero[] = baseHeroes.map(hero => ({
  ...hero,
  picture: `/${hero.name.toLowerCase().replace(/\s+/g, "-")}.png`
}))

export const Role = {
  Lane: "Lane",
  Jungle: "Jungle",
  Roam: "Roam"
} as const

export type Role = typeof Role[keyof typeof Role]