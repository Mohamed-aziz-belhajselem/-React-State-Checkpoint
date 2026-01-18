import React from "react";
import Counter from "./Components/Counter";

class App extends React.Component{
     constructor(){
      super()

      this.state={
          person:{
            fullname:"Cristiano Ronaldo", 
            bio:" est une légende du football portugais, né le 5 février 1985 à Madère, connu pour sa carrière exceptionnelle avec des clubs comme Manchester United, le Real Madrid, la Juventus et son club actuel, Al-Nassr, ainsi qu'avec l'équipe nationale du Portugal, qu'il a menée à la victoire à l'Euro 2016", 
            imgSrc:"https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg", 
            profession:"Footbolleur"},
          show : false
      }
     }

toggleShow=()=>{
    this.setState({show: !this.state.show})
  }


     render(){
      return(
        <div>
             <button onClick={this.toggleShow}>{this.state.show ? "Hide the profile":"Show the profile"}</button>

             {
              this.state.show && <Counter person={this.state.person}/>
             }
        </div>
      )
     }
}

export default App