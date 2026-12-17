import type { Recipe } from "@/types/recipe"

const RECIPES_URL = "http://files.tetervak.com/exams/data/ten-recipes.json"

export async function getRecipes(): Promise<Recipe[]> {
  const response = await fetch(RECIPES_URL, {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch recipes (${response.status})`)
  }

  return response.json()
}
