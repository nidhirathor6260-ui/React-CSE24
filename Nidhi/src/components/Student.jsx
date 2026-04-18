import React from 'react';
import '../App.css';

function Student({name , course, marks}){
    return (
       
        <div class='box'>
          
          <div class='innerbox'>
             <h1>{name}</h1>
             <p>Course: {course}</p>
             <p>Marks: {marks}</p>
          </div>
           
        </div>
    );
}

export default Student;