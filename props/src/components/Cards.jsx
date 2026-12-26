import {Bookmark} from "lucide-react"

const Cards = () => {
  return (
    <div>
      <div className="card">
          <div className="card">

        <div className="top">
          <img src="https://play-lh.googleusercontent.com/E2Nyw1kSrYFvi5DFOznWOR2iXY9mwxwfYHXV37aLHmuKtEW3gs7StIvVptoV2x8_ykiHQQmliwpfDsFm0Quuwbk=w240-h480-rw" alt="" />
          <button>Save   <Bookmark /> </button>
        </div>
        <div className="centre">
          <h3>Amazon  <span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div>
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>

        </div>

        <div className="bottom">
        
            <div>
              <h3>$120/hr</h3>
              <p>Mumbai , India</p>
            </div>
            <div>
              <button>Apply Now</button>
            </div>
     

        </div>
        

      </div>
      </div>
    </div>
  )
}

export default Cards
