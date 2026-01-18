import React from "react";

class Counter extends React.Component{
     constructor(props){
      super(props)

      this.state={
       count:0
      }
     }


componentDidMount(){
    setInterval(() => this.setState({count : this.state.count +1}) , 1000);
}

     render(){
      return(
        <div> 
            <h3>{this.state.count}</h3>
                <h3>{this.props.person.fullname}</h3>
              <h4>{this.props.person.profession}</h4>
             <p>{this.props.person.bio}</p>
             <img src={this.props.person.imgSrc}/>

        </div>
      ) 
    }

      
}


export default Counter