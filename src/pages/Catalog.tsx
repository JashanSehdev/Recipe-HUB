import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRecipeAsync, getSearchedRecipeAsync } from "../Redux/recipiReducer";
import ProductCard from '../components/ProductCard'
import styles from '../stylesheet/catalog.module.css'
import TextField from '@mui/material/TextField';
import { RecipiType } from "../types/Recipe";
import { RootState, AppDispatch } from "../store";

export default function Catalog() {
    const recipies: RecipiType[] = useSelector((state: RootState) => state.get_recipes.recipies);
    const dispatch = useDispatch<AppDispatch>();
    const [query, setQuery] = useState<string>("")
    useEffect(() => {
        dispatch(getRecipeAsync());
    }, [])

 

    //Debouncing

    const debounce = (func: (...args: any[]) => void, delay : number) => {
        let timeoutId : ReturnType<typeof setTimeout >;
        return (...args : any[]) => {
            clearTimeout(timeoutId);
            timeoutId  = setTimeout(() => func(...args), delay);
        };
    };

     // Use debounce to delay the search function
  const handleSearch = useMemo(() =>
    debounce((searchTerm : string) => {
      dispatch(getSearchedRecipeAsync(searchTerm))
      // Imagine this is an API call to fetch search results
    }, 300), // 500ms delay
    [dispatch]
  );

    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    handleSearch(e.target.value);
  };

    return (
        <div >

            <TextField id="outlined-search" label="Search field" type="search" value={query} onChange={handleChange} />

            <div className={styles.container}>
                {
                    recipies.map((item: RecipiType) => (<ProductCard recipi={item} key={item.id} />))
                }
            </div>

        </div>
    )

}