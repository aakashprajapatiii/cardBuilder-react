import Card from "./Card"
import EmptyCard from "./EmptyCard"


const CardContainer = (props) => {

  let {alluser, deleteHandler} = props;

  return (
    <div className='cardContainer'>

      {
        alluser.length>0 ? alluser.map(function(user,idx){

        return <Card id={idx} key={idx} user={user} deleteHandler={deleteHandler} />

      }) : <EmptyCard/>
      }

    </div>
  )
}

export default CardContainer