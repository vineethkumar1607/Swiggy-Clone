import { useState, useEffect } from "react"

const User = ({ name, location, number }) => {
    const [count] = useState(0)
    const [count2] = useState(2)
    console.log("count" + count)

    useEffect(() => {
        const timer = setInterval(() => {
            console.log("setinterval inside useEffect")
        }, 1000);

        return () => {
            clearInterval(timer)
            console.log("Component unmounted")
        }
    }, []);
    return (


        <div>
            {console.log("render / return")}

            <h2>Functional Component</h2>
            <span></span>
            <h1>Count: {count}</h1>
            <h1>Count2: {count2}</h1>
            <h3>Name: {name}</h3>
            <p>Location: {location}  </p>
            <p>Number: {number}   </p>

        </div>
    )
}
export default User;