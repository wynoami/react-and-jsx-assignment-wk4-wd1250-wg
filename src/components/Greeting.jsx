import day from "../assets/day.svg"
import evening from "../assets/evening.svg"
import night from "../assets/night.svg"

function Greeting() {
    const hour = new Date().getHours()

    let image = night
    let text = "Good Night!"

    if (hour >= 6 && hour < 12) {
        image = day
        text = "Good Morning!"
    } else if (hour >= 12 && hour < 17) {
        image = day
        text = "Good Afternoon!"
    } else if (hour >= 17 && hour < 21) {
        image = evening
        text = "Good Evening!"
    }

    return (
        <h1 className="greeting">
            <img src={image} alt="" />
            {text}
        </h1>
    )
}

export default Greeting