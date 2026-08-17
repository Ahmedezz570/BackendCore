import React from 'react';

function UserCard ({name , role}){
              return (
                    <div>
                        <h2>{name}</h2> 
                        <p>{role}</p>
                        <button onClick={alert(`Hello${name}`)}>Cick</button>               
                    </div>
              );      
}



export default UserCard ;