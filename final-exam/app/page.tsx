import Image from "next/image"

import chefGif from "@/assets/swedish-chef.gif"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

//copying the layout from https://files.tetervak.com/exams/data/ten-recipes.json
interface Recipe {
  id: string
  dishName: string
  cuisineType: string
  available: boolean
  featured: boolean
  rating: number
  servings: number
}

export default async function Page() {
  const response = await fetch(
    "http://files.tetervak.com/exams/data/ten-recipes.json",
    { cache: "no-store" }
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch recipes (${response.status})`)
  }

  const recipes: Recipe[] = await response.json()

  return (
    <section className="my-4">
      <div className="my-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary">Recipes Data</h2>
          <p className="mt-1 text-muted-foreground">
            {recipes.length} recipes loaded from the server.
          </p>
        </div>
        <Image
          src={chefGif}
          alt="Swedish Chef"
          className="h-auto w-64 rounded-lg"
          unoptimized
        />
      </div>

      <Card className="py-0">
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/60 hover:bg-muted/60">
                <TableHead className="pl-6">ID</TableHead>
                <TableHead>Dish</TableHead>
                <TableHead>Cuisine</TableHead>
                <TableHead className="text-right">Rating</TableHead>
                <TableHead className="text-right">Servings</TableHead>
                <TableHead>Available</TableHead>
                <TableHead className="pr-6">Featured</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recipes.map((recipe, index) => (
                <TableRow
                  key={recipe.id}
                  className={cn(
                      //I might be addicted to striping tables
                    index % 2 === 1 &&
                      "bg-slate-100/70 hover:bg-slate-200/70 dark:bg-slate-800/50 dark:hover:bg-slate-800/70"
                  )}
                >
                  <TableCell className="pl-6 font-mono text-xs text-muted-foreground">
                    {recipe.id}
                  </TableCell>
                  <TableCell className="font-medium">
                    {recipe.dishName}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                      {recipe.cuisineType}
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {recipe.rating}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {recipe.servings}
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                        recipe.available
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {recipe.available ? "Yes" : "No"}
                    </span>
                  </TableCell>
                  <TableCell className="pr-6">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                        recipe.featured
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {recipe.featured ? "Yes" : "No"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  )
}
