

const Form = () => {
  return (
    <div className="formContainer">

        <form>

            <h4>Create Your Digital Identity</h4>

            <div className="inputContainer">
                <label htmlFor="name">Full name</label>
                <input type="text" id="name" placeholder="Jhon Doe"/>
            </div>

            <div className="inputContainer">
                <label htmlFor="profession">Profession</label>
                <input type="text" id="profession" placeholder="Developer"/>
            </div>

            <div className="inputContainer">
                <label htmlFor="img">Image Address</label>
                <input type="text" id="img" placeholder="IMG URL"/>
            </div>

            <div className="inputContainer">
                <label htmlFor="description">Description</label>
                <input type="text" id="description" placeholder="Gen AI Developer working in.."/>
            </div>

            <button>Create User Card</button>

        </form>

    </div>
  )
}

export default Form