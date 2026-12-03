export default function App() {
  function signUp(formData) {
    // const email = formData.get("email");
    // const password = formData.get("password");
    // const employmentStatus = formData.get("employmentStatus");
    // const dietaryRestrictions = formData.getAll("dietaryRestrictions");
    // const favColor = formData.get("favColor");

    // // console.log(dietaryRestrictions)
    // // console.log(email);
    // // console.log(password);
    // // console.log(employmentStatus);
    // // console.log(dietaryRestrictions);
    // console.log(favColor);

    const data = Object.fromEntries(formData);
    console.log(data);
    const dietaryRestrictions = formData.getAll("dietaryRestrictions");
    const allData = { ...data, dietaryRestrictions };
    console.log(allData);
  }

  return (
    <section>
      <h1>Forms: Object.fromEntries</h1>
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

        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          defaultValue="This is a description"
        ></textarea>

        <fieldset>
          <legend>Employment Status:</legend>
          <label>
            <input type="radio" name="employmentStatus" value="unemployed" />
            Unemployed
          </label>
          <label>
            <input type="radio" name="employmentStatus" value="part-time" />
            Part-time
          </label>
          <label>
            <input
              type="radio"
              name="employmentStatus"
              defaultChecked={true}
              value="full-time"
            />
            Full-time
          </label>
        </fieldset>

        <fieldset>
          <legend>Dietary restrictions:</legend>
          <label>
            <input type="checkbox" name="dietaryRestrictions" value="kosher" />
            Kosher
          </label>
          <label>
            <input type="checkbox" name="dietaryRestrictions" value="vegan" />
            Vegan
          </label>
          <label>
            <input
              type="checkbox"
              name="dietaryRestrictions"
              defaultChecked={true}
              value="gluten-free"
            />
            Gluten-free
          </label>
        </fieldset>

        <label htmlFor="favColor">What's your fav color</label>

        <select
          name="favColor"
          id="favColor"
          // defaultValue={"BLue"}
          defaultValue={""}
          required
        >
          <option value="" disabled>
            --Choose a color--
          </option>
          <option value="Red">Red</option>
          <option value="Orange">Orange</option>
          <option value="Yellow">Yellow</option>
          <option value="Green">Green</option>
          <option value="BLue">BLue</option>
          <option value="Indigo">Indigo</option>
          <option value="Violet">Violet</option>
        </select>

        <button>Submit</button>
      </form>
    </section>
  );
}
