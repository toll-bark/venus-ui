import logo from "./aca-removebg.png";
import "./work.css"

const Work = () => {
    return (
        <div id="work">
            <div id="work-logo">
                <img
                    src={logo}
                    alt="ACA Group logo"
                />
            </div>
            <div id="work-data">
                <p>Associate Product Engineer</p>
                <p>ACA Group · July 2026 - Present</p>
                <p>Durham, NC, United States · Hybrid</p>
            </div>
        </div>
    )
}

export default Work;