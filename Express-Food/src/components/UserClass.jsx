import React from "react";
import UserContext from './UserContext'

class UserClass extends React.Component {
    constructor(props) {
        super(props)


        this.state = {
            userInfo: {
                name: "Vineeth",
                location: "Hyderabad",
            }
        }
        console.log("Constructor")
        // console.log(this.state)
    }

    async componentDidMount() {
        const response = await fetch("https://api.github.com/users/akshaymarch7");
        const data = await response.json();

        // console.log(data)

        // console.log('Storing timer ID:', this.timer)
    //    this.timer =  setInterval(()=>{
    //         console.log("setInterval")
    //         console.log('Interval running, timer ID:', this.timer);
    //     }, 1000)
    //     console.log('Timer ID stored:', this.timer);

        this.setState({
            userInfo: data
        })

    // console.log("component did Mount")

    }

    componentDidUpdate(){
        // console.log("Component DId Update")
    }

    componentWillUnmount(){
        // console.log('Clearing timer:', this.timer);
        // clearInterval(this.timer)
        // console.log("Component will Unmount")
    }
    render() {

        // console.log('Render')
        const { name, location, avatar_url
        } = this.state.userInfo

        return (
            <div>
                <figure>
                    <img src={avatar_url} alt="USer photo" />
                </figure>
                <h3>Name : {name}</h3>
                <UserContext.Consumer>
                    {({userLoggedIn})=><h1>{userLoggedIn}</h1>}
                </UserContext.Consumer>
            
                <p>Location: {location}</p>

            </div>
        )
    }

}

export default UserClass;











// import React from "react";

// class UserClass extends React.Component {
//     constructor(props) {
//         super(props)

//         this.state = {
//             count: 0,
//             count2: 2,

//         }
//         this.handleCount = this.handleCount.bind(this)
//         console.log(`${props.name} Child Constructor`);

//     }


//     handleCount() {
//         this.setState({
//             count: this.state.count + 1,
//             count2: this.state.count2 + 2
//         })

//     }
//     componentDidMount() {
//         console.log(`${this.props.name}Child componentDidMount`)
//     }


//     render() {

//         console.log(this.props.name + " Child render method");
//         const { name, location, number } = this.props
//         const { count, count2 } = this.state
//         return (
//             <div>


//                 <h2>Class Component</h2>
//                 <span></span>
//                 <h1>Count:{count}</h1>
//                 <h1>Count2:{count2}</h1>
//                 <button onClick={this.handleCount}>increase count</button>
//                 <h3>Name : {name}</h3>
//                 <p>Location: {location}</p>
//                 <p>Number: {number}</p>
//             </div>
//         )
//     }

// }

// export default UserClass;