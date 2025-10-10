import react, {Component} from "react";

class BasicInfo extends Component {

  render(){
    const { person } = this.props;

    return(
        <div className="card">
        <p><strong>Name:</strong> {person.name}</p>
        <p><strong>Phone:</strong> {person.phone}</p>
        <p> <strong>DOB:</strong> {person.dob}</p>
        <p><strong>Email:</strong> {person.email}</p>
      </div>
    );
  }
}

export default BasicInfo;