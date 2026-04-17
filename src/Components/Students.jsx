
import React, { Component } from "react";

class Student extends Component {
  render() {
    return (
      <div className="card m-3" style={{ width: "18rem" }}>
        <img
          src={this.props.image}
          className="card-img-top"
          alt="student"
        />
        <div className="card-body">
          <h5 className="card-title">{this.props.name}</h5>
          <p className="card-text">Age: {this.props.age}</p>
        </div>
      </div>
    );
  }
}

export default Student;