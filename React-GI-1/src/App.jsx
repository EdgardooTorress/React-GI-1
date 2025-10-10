import React, { Component } from "react";
import BasicInfo from "./BasicInfo";

//VERY EASY: Inside of your ‘App’ class ‘render’ method, return a div with your basic
// information for example name, number, date of birth and etc.
// This div should be hard-coded to prepare for the Medium Challenge.
// class App extends Component {

//   render(){ //what you see on the screen
//     return(
//       <div className="card">
//         <h1>Basic information</h1>
//         <p>Name: Edgardo Torres</p>
//         <p>Phone: 704-555-1234</p>
//         <p>DOB: 05-06-1999</p>
//         <p>Email:etorres17@r2happrentice.org </p>
//       </div>
//     )
//   }
// }

//EASY: Create a ‘constructor’ that takes in ‘props’ , call the ‘super()’ method,
// and set ‘this.state’ to an empty object inside of the ‘App’ class.
//  Inside of ‘this.state’ create a ‘person’ property and set it to an empty object

// class App extends Component{
//   constructor(props){
//     super(props);
//     this.state ={
//       person: {}
//     }
//   }
//   render(){
//     return(
//         <div className="card">
//         <h1>Basic information</h1>
//         <p>Name: Edgardo Torres</p>
//         <p>Phone: 704-555-1234</p>
//         <p>DOB: 05-06-1999</p>
//         <p>Email:etorres17@r2happrentice.org </p>
//       </div>
//     );
//   }
// }

//MEDIUM: Replace all of the hard-coded data with data from ‘this.state.person’ in the constructor.
// Then take the returned ‘div’ and create a component, pass state into it and import it as ‘BasicInfo’.
//(This challenge should not change the look of the page)

// class App extends Component{
//   constructor(props){
//     super(props);
//     this.state ={
//       person: {
//         id: 1,
//         name: "Edgardo Torres",
//         phone: "704-555-1234",
//         dob: "05-06-1999",
//         email: "etorres17@r2happrentice.org"
//       }
//     }
//   }
//   render(){
//     return(
//         <div className="container">
//           <h1>Basic information</h1>
//           <BasicInfo person={this.state.person} />
//           </div>
//     );
//   }
// }

//HARD: Now that you have a basic react app to display one person’s worth of information,
// now modify the app to iterate over an array of people’s basic information,
// while still keeping the new list of contacts in the top-level of state.

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      people: [
        {
          id: 1,
          name: "Edgardo Torres",
          phone: "704-555-1234",
          dob: "05-06-1999",
          email: "etorres17@r2happrentice.org",
        },
        {
          id: 2,
          name: "Jaimer Torres",
          phone: "704-555-5678",
          dob: "05-06-1999",
          email: "jtorres17@r2happrentice.org",
        },
        {
          id: 3,
          name: "John Doe",
          phone: "704-999-1234",
          dob: "01-01-2000",
          email: "jdoe17@r2happrentice.org"
        },
      ]
    };
  }
  render() {
    return (
      <div className="container">
        <h1>Contacts</h1>
        {this.state.people.map((p) => (
          <BasicInfo key={p.id} person={p} />
        ))}
      </div>
    );
  }
}

export default App;
