import React from "react";
import { ClaudeRecipe } from "./components/ClaudeRecipe";
import { IngredientsList } from "./components/IngredientsList";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipeShown, setRecipeShown] = React.useState(false);

  const ingredientsListItems = ingredients.map((ingredient, index) => (
    <li key={index}>{ingredient}</li>
  ));

  /**
   * Challenge: use form action instead of onSubmit to
   * handle the data from the form
   */

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
    console.log("submitted");
  }
  function toggleRecipe() {
    setRecipeShown((prev) => !prev);
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button className="add-ingredient-btn">Add ingredient</button>
      </form>
      {ingredients.length > 0 ? (
         <IngredientsList
              ingredients={ingredients}
              toggle={toggleRecipe}
              />
      ) : null}
      {recipeShown && <ClaudeRecipe />}
    </main>
  );
}
