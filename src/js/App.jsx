import { useState } from "react";

function TrafficLight() {
    const [color, setColor] = useState("");

    return (
        <div id="container">
            <div
                className={`luz red ${color === "red" ? "on" : ""}`}
                onClick={() => setColor("red")}
            ></div>

            <div
                className={`luz yellow ${color === "yellow" ? "on" : ""}`}
                onClick={() => setColor("yellow")}
            ></div>

            <div
                className={`luz green ${color === "green" ? "on" : ""}`}
                onClick={() => setColor("green")}
            ></div>
        </div>
    );
}

export default function App() {
    return (
        <div className="container">
            <TrafficLight />
        </div>
    );
}