

const Card = (props) => {

  let {user, id, deleteHandler} = props;

  return (
    <div id={id} className="card">

        <img src={user.img} alt="" />

          <div className="right">

              <div className="top">
                <h5>{user.name}</h5>
                <h6>{user.role}</h6>
              </div>

              <div className="bottom">
                <p>{user.desc}</p>
              </div>

              <button onClick={ () => {deleteHandler(id)} } >Delete <i className="ri-delete-bin-6-line"></i></button>

          </div>

    </div>
  )
}

export default Card