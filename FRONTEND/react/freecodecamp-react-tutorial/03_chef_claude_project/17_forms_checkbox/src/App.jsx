export default function App() {
  function signUp(formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    console.log(password);
    /// const dietarRestrictions = formData.get("dietarRestrictions"); // here we use name property like email or password but since it's radio you've to include the value property in each radion input emement. think of a vlaue property is the value you'll store in a database
    const dietarRestrictions = formData.getAll("dietarRestrictions");
    // here we get an array when we use getAll
    console.log(dietarRestrictions);
  }

  return (
    <>
      <h1>Forms: Checkbox</h1>

      <section>
        <h1>Signup form</h1>
        <form action={signUp}>
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            defaultValue="joe@schmoe.com"
            type="email"
            name="email"
            placeholder="joe@schmoe.com"
          />

          <label htmlFor="password">Password:</label>
          <input
            id="password"
            defaultValue="password123"
            type="password"
            name="password"
          />

          <label htmlFor="description">Description</label>
          <textarea name="description" id="description">
            default value
          </textarea>
          <fieldset>
            <legend>Dietary restrictions: </legend>
            <label htmlFor="">
              <input
                type="checkbox"
                name="dietarRestrictions"
                value={"Kosher"}
              />{" "}
              {/* Think of a value as a value you'll store in a database */}
              Kosher
            </label>
            <label htmlFor="">
              <input
                type="checkbox"
                name="dietarRestrictions"
                value={"Vegan"}
              />
              {/*defaultChecked i can put multiple checked boxes here */}
              Vegan
            </label>
            <label htmlFor="">
              <input
                type="checkbox"
                name="dietarRestrictions"
                value={"Gluten-free"}
                defaultChecked
              />
              {/* or  defaultChecked={true} */}
              Gluten-free
            </label>
          </fieldset>
          <button>Submit</button>
        </form>
      </section>
    </>
  );
}
