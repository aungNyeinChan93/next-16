import React from "react";

const TestFetchPage = async () => {
  const recipes = await getAllRecipes();
  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(recipes, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};
export default TestFetchPage;

// get all recipes
export async function getAllRecipes() {
  const response = await fetch("https://dummyjson.com/recipes");
  if (!response.ok) {
    return null;
  }
  const { recipes } = await response.json();
  return recipes;
}
