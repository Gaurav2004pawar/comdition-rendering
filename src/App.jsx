import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Image
import img from "../public/user.png"; // adjust path if needed

class App extends Component {
  constructor() {
    super();

    // All Data
    this.allStudents = [
      {
          name: "Aniket Boke",
          phone: 909878657,
          email: "aniketb@gmail.com",
          course: "MERN",
          imgPath: img,
        },
        {
          name: "Gaurav Pawar",
          phone: 9087675434,
          email: "gauravp@gmail.com",
          course: "MERN",
          imgPath: img,
        },
        {
          name: "Ganesh Kasave",
          phone: 9056432321,
          email: "ganeshk@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Pratiksha Shirsat",
          phone: 9076569854,
          email: "pratikshas@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Komal Suryawanshi",
          phone: 7656543212,
          email: "komals@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Pradnya Thite",
          phone: 7620897656,
          email: "pradnyat@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Rekha Karbhal",
          phone: 7689098767,
          email: "rekhak@gmail.com",
          course: "MERN",
          imgPath: img,
        },
        {
          name: "Abhay Gore",
          phone: 8909897654,
          email: "abhayg@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Vishakha Chinchane",
          phone: 7898097865,
          email: "vishakhac@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
      ];
      
      const mern_students = [
        {
          name: "Rekha Karbhal",
          phone: 7689098767,
          email: "rekhak@gmail.com",
          course: "MERN",
          imgPath: img,
        },
        {
          name: "Aniket Boke",
          phone: 909878657,
          email: "aniketb@gmail.com",
          course: "MERN",
          imgPath: img,
        },
        {
          name: "Gaurav Pawar",
          phone: 9087675434,
          email: "gauravp@gmail.com",
          course: "MERN",
          imgPath: img,
        },
      ];
      
      const python_students = [
        {
          name: "Ganesh Kasave",
          phone: 9056432321,
          email: "ganeshk@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Pratiksha Shirsat",
          phone: 9076569854,
          email: "pratikshas@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Komal Suryawanshi",
          phone: 7656543212,
          email: "komals@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Pradnya Thite",
          phone: 7620897656,
          email: "pradnyat@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Abhay Gore",
          phone: 8909897654,
          email: "abhayg@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
        {
          name: "Vishakha Chinchane",
          phone: 7898097865,
          email: "vishakhac@gmail.com",
          course: "Python FS",
          imgPath: img,
        },
    ];

    this.state = {
      students: this.allStudents
    };
  }

  // Filter Functions
  showAll = () => {
    this.setState({ students: this.allStudents });
  };

  showMERN = () => {
    const mern = this.allStudents.filter(s => s.course === "MERN");
    this.setState({ students: mern });
  };

  showPython = () => {
    const python = this.allStudents.filter(s => s.course === "Python FS");
    this.setState({ students: python });
  };

  render() {
    return (
      <div className="container">
        
        <h1 className="text-center my-4"> Student Dashboard</h1>

        {/* Buttons */}
        <div className="text-center mb-4">
          <button className="btn btn-primary m-2" onClick={this.showAll}>All</button>
          <button className="btn btn-success m-2" onClick={this.showMERN}>MERN</button>
          <button className="btn btn-warning m-2" onClick={this.showPython}>Python</button>
        </div>

        {/* Cards */}
        <div className="d-flex flex-wrap justify-content-center">
          {this.state.students.map((item, index) => (
            <div key={index} className="card m-3 shadow" style={{ width: "18rem" }}>
              
              <img src={item.imgPath} className="card-img-top" alt="student" />

              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text"> {item.phone}</p>
                <p className="card-text">{item.email}</p>
                <p className="card-text"> {item.course}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    );
  }
}

export default App;