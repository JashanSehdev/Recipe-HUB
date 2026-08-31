export type RecipiType = {
    id : number,
    name : string,
    ingredients: string[],
    instructions: string[],
    image: string,
    difficulty: string,
    mealType: string[],
    prepTimeMinutes: number,
    cookTimeMinutes:number,
    serving: number,
    caloriesPerServing: number,
    tags: string[]

}