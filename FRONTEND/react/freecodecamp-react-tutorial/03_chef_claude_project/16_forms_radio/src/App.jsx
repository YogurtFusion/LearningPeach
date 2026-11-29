export default function App() {
  function signUp(formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    console.log(password);
    const employmentStatus = formData.get("employmentStatus") // here we use name property like email or password but since it's radio you've to include the value property in each radion input emement. think of a vlaue property is the value you'll store in a database
    console.log(employmentStatus);
    
  }

  return (
    <>
      <h1>Forms: Radio</h1>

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
            <legend>Employment Status:</legend>
            <label htmlFor="">
              <input type="radio" name="employmentStatus" value={"Unemployed"} /> {/* Think of a value as a value you'll store in a database */}
              Unemployed
            </label>
            <label htmlFor="">
              <input type="radio" name="employmentStatus" value={"Part Time"} />
              Part time
            </label>
            <label htmlFor="">
              <input type="radio" name="employmentStatus" value={"Full Time"} defaultChecked />{/* or  defaultChecked={true} */}
              Full Time
            </label>
          </fieldset>
          <button>Submit</button>
        </form>
      </section>
    </>
  );
}
