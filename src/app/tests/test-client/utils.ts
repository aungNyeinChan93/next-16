import axios from "axios";


export async function recipeImages() {
    const {
        data: recipes
    } = await axios.get("http://localhost:3000/api/recipes");
    return recipes.map((recipe: any) => recipe?.image)
}