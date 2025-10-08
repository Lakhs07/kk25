import '../Event/Event.css'
import poet from '../images/poetry.jpg'
import story from '../images/story.jpg'
import podcast from '../images/podcast.jpg'
import speech from '../images/speech.jpg'
import comment from '../images/commentry.jpg'
import budget from '../images/budget.jpg'
import treasure from '../images/treasure.jpg'
import college from '../images/college.png'
import sing from '../images/sing.jpg'
import instruments from '../images/instruments.jpg'
import storytelling from '../images/storytelling.webp'
import tune from '../images/tune.png'
import music from '../images/music.png'

const Event = () =>{
    return(
        <>
            <h2 className="head"> கல்லூரி கலைத் திருவிழா போட்டி விவரங்கள்</h2>

           <div class="grid" id="compGrid" role="list">
       
                <button class="card" role="listitem" >
                <div class="comp-name">Poetry Contest <br/> கவிதைப் போட்டி</div>
                <img src={poet}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">Short Story Writing <br/> சிறுகதை எழுதுதல் </div>
                 <img src={story}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">Podcast Competition <br/> போட்காஸ்ட் போட்டி</div>
                <img src={podcast}/>
                </button>

                <button class="card" role="listitem" >
                <div class="comp-name">Speech Competition <br/> பேச்சுப் போட்டி</div>
                <img src = {speech}/>
                </button>

               
                <button class="card" role="listitem" >
                <div class="comp-name">Commentary Contest <br/>  வர்ணைனப்ேபாட் </div>
                <img src={comment}/>
                </button>

                <button class="card" role="listitem">                
                <div class="comp-name">Budget Battle<br/> பட்ஜெட் போர்</div>
                 <img src={budget}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">Treasure Hunt <br/> புதையல் வேட்டை</div>
                <img src={treasure}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">College 2.0 <br/>  Tech ல ம் கலக் ேவாம</div>
                <img src = {college}/>
                </button>

                <button class="card" role="listitem" >
                <div class="comp-name">Solo Singing <br/> தனிப்பாடல் ேபாட்டி </div>
                <img src={sing}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">Instruments <br/>வாத்திய இசை	 </div>
                <img src={instruments}/>
                </button>

                <button class="card" role="listitem" >
                <div class="comp-name">Musical Storytelling <br/>  சொல்இசைப்  போட்டி </div>
                <img src = {storytelling}/>
                </button>

               
                <button class="card" role="listitem" >
                <div class="comp-name">Lyrics writting with Tune <br/> பாடல்வரிகள் எழுதும் போட்டி  </div>
                <img src={tune}/>
                </button>

                <button class="card" role="listitem">                
                <div class="comp-name">Music around you<br/> வாழ்க்கையின் இசை</div>
                 <img src={music}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">Dance - Solo <br/>  தனி நடனம்</div>
                <img src={treasure}/>
                </button>

                <button class="card" role="listitem">
                <div class="comp-name">Dance - Group <br/> குழு நடனம் </div>
                <img src = {college}/>
                </button>

      </div>

        </>
    )
}

export default Event;