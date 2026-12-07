import headshot from "./headshot.png";
import "./headshot.css"

const Headshot = () => {
    return (
        <div id="headshot">
            <img id="headshot-img"
                src={headshot}
                alt="headshot latest"
            />
            <p id="headshot-caption">FIG 1 &#8212; HEADSHOT</p>
        </div>
    );
}

export default Headshot;