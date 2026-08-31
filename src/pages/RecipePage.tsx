import { light } from "@mui/material/styles/createPalette";
import { RecipiType } from "../types/Recipe"
import { useLocation } from "react-router-dom"
import styles from '../stylesheet/recipe.module.css'

// type RecipeProp = {
//     recipe : RecipiType
// }

export default function RecipePage ( ) {
    const {state} = useLocation();
    const recipe : RecipiType = state;
    return (
        <div className={styles.container}>
            <img src={recipe.image} alt="" />
            <h1>{recipe.name}   </h1>
            <ul>
                <li>Difficulty : {recipe.difficulty}</li>
                <li>prep: {recipe.prepTimeMinutes} min</li>
                <li>Cook: {recipe.cookTimeMinutes} min</li>
                <li>Serving : {recipe.serving}</li>
                <li>Calories per serving : {recipe.caloriesPerServing}</li>
                <li>tags: <ul>
                                {
                                    recipe.tags.map((item, index) => <li key={index}>{item}</li>)
                                }
                        </ul>
                </li>
            </ul>
            <div>
                <h2>Ingredients</h2>
                <ul>
                    {
                        recipe.ingredients.map((item, index) => <li key={index}>{item} </li>)
                    }
                </ul>
            </div>
            <div>
                <h2>Instructions</h2>
                <ol>
                    {
                        recipe.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)
                    }
                </ol>
            </div>
        </div>
    )
}