

const Card = () => {
  return (
    <div className="card">

        <img src="https://i.pinimg.com/736x/48/3f/5b/483f5b2d29c8f6ff78330105489ad89f.jpg" alt="" />

          <div className="right">

              <div className="top">
                <h5>Emma Williams</h5>
                <h6>Software Developer</h6>
              </div>

              <div className="bottom">
                <p>Software Engineer building reliable and impactful digital solutions.</p>
              </div>

              <button>Delete <i class="ri-delete-bin-6-line"></i></button>

          </div>

    </div>
  )
}

export default Card