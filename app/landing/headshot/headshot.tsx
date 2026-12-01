import headshot from "./headshot.png";
import "./headshot.css"

export function Headshot() {
    return (
        <div className="headshot">
            <img className="headshot-img"
              src={headshot}
              alt="headshot latest"
            />
            <p className="headshot-caption">FIG 1 &#8212; HEADSHOT</p>
        </div>
    )
}