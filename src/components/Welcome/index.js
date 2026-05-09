import { Component } from "react";
import "./index.css";
import confetti from 'canvas-confetti'

class Welcome extends Component{
    state={isSubscribe:false}
    onClickSubscribe=()=>{
    const {isSubscribe} = this.state
    if (!isSubscribe) {
            confetti({
                particleCount: 150,
                spread: 90,
                origin: {y: 0.6},
            })
    }

    this.setState(prevState=>({
        isSubscribe:!prevState.isSubscribe
    }))
  }
    render(){
                const {isSubscribe} = this.state;
                return(
                    <div className="bg-container">
                        <h1 className="heading">Welcome</h1>
                        <p className="description">Thank you! Happy Learning</p>
                        {isSubscribe ?
                            (<button type="button" className="subscribed-button" onClick={this.onClickSubscribe}>Subscribed</button>):
                            (<button type="button" className="subscribe-button" onClick={this.onClickSubscribe}>Subscribe</button>)
                        }
                    </div>
                )
            }
                           
}
export default Welcome;
