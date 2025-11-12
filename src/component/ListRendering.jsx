import React from "react";
export default function ListRendering(){
    const fruits=["guava","sapota","orange","mango"];
    const user=[{ id:1,name:"rakshitha"},
        { id:2,name:"rachana"},
        { id:3,name:"arjun"},];
        console.log(fruits.length);

        return(
            <div>
                <h3> fruits List</h3>
                {fruits.map((fruit,ind) =>(
                    <li key={ind}> {fruit}</li>
                ))}
                <h3> user data</h3>
                {user.length >0 ? (
                    <ul>
                        {user.map((user)=>(
                            <li key={user.id}>
                                {user.id}.{user.name}
                                </li>
                        ))}
                    </ul>
                ) : (
                    <p>no data found</p>
                )}

            </div>
        )

    }