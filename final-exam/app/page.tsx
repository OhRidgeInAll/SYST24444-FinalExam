import Image from "next/image"

import chefGif from "@/assets/swedish-chef.gif"
import { getRecipes } from "@/lib/recipes"

export default async function Page() {
  const recipes = await getRecipes()

  return (
    <section className="my-4">
      <h2 className="my-4 text-3xl font-bold text-primary">Recipes Data</h2>
      <p className="mb-4 text-muted-foreground">
        Loaded {recipes.length} recipes from the server.
      </p>
      <Image
        src={chefGif}
        alt="Swedish Chef"
        className="my-4 h-auto w-64 rounded-lg"
        unoptimized
      />
      <ul className="space-y-2">
        {recipes.map((recipe) => (
          <li key={recipe.id} className="rounded-lg border p-3">
            <span className="font-medium">{recipe.dishName}</span>{" "}
            <span className="text-muted-foreground">
              ({recipe.cuisineType})
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
