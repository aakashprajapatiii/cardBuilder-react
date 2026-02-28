import Form from "./components/Form"
import CardContainer from "./components/CardContainer"
import { useState } from "react"


const App = () => {

  const [alluser, setalluser] = useState([]);
  const [name, setname] = useState("");
  const [role, setrole] = useState("");
  const [img, setimg] = useState("");
  const [desc, setdesc] = useState("");



  function submitHandler(dets){
    dets.preventDefault();

    setalluser([...alluser,{name, role, img, desc}]);

    setname("");
    setrole("");
    setimg("");
    setdesc("");
  }

  function deleteHandler(idx){
    
    let copyuser = [...alluser];
    copyuser.splice(idx,1);

    setalluser(copyuser);

  }

  return (
    <div className="app">

      <Form submitHandler={submitHandler} alluser={alluser} setalluser={setalluser} name={name} setname={setname} role={role} setrole={setrole} img={img} setimg={setimg} desc={desc} setdesc={setdesc} />

      <CardContainer alluser={alluser} deleteHandler={deleteHandler} />

    </div>
  )
}

export default App