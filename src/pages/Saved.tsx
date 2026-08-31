import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRecipeAsync } from "../Redux/recipiReducer";
import ProductCard from '../components/ProductCard'
import styles from '../stylesheet/catalog.module.css'
import TextField from '@mui/material/TextField';
import { RecipiType } from "../types/Recipe";
import { RootState, AppDispatch } from "../store";

export default function Catalog() {
    const recipies: RecipiType[] = useSelector((state: RootState) => state.saved_recipes.savedRecipes);
    const dispatch = useDispatch<AppDispatch>();
    useEffect(() => {
        dispatch(getRecipeAsync());
    }, [])

    return (
        <div className={styles.container}>
            
            <TextField id="outlined-search" label="Search field" type="search" />

            <div className={styles.container}>
                {
                    recipies.map((item: RecipiType) => (<ProductCard recipi={item} key={item.id} />))
                }
            </div>

        </div>
    )

}