

const Form = (props) => {

    let {submitHandler, name, setname, role, setrole, img, setimg, desc, setdesc } = props;

  return (
    <div className="formContainer">

        <form onSubmit={ (dets) => {submitHandler(dets)} }>

            <h4>Create Your Digital Identity</h4>

            <div className="inputContainer">
                <label htmlFor="name">Full name</label>
                <input value={name} onChange={ (dets) => setname(dets.target.value) } required type="text" id="name" placeholder="Jhon Doe"/>
            </div>

            <div className="inputContainer">
                <label htmlFor="profession">Profession</label>
                <input value={role} onChange={ (dets) => setrole(dets.target.value) } required type="text" id="profession" placeholder="Developer"/>
            </div>

            <div className="inputContainer">
                <label htmlFor="img">Image Address</label>
                <input value={img} onChange={ (dets) => setimg(dets.target.value) } required  type="text" id="img" placeholder="IMG URL"/>
            </div>

            <div className="inputContainer">
                <label htmlFor="description">Description</label>
                <input value={desc} onChange={ (dets) => setdesc(dets.target.value) } required  type="text" id="description" placeholder="Gen AI Developer working in.."/>
            </div>

            <button>Create User Card</button>

        </form>

    </div>
  )
}

export default Form