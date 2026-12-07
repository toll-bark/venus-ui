import IntroService from "./intro.service";

const service = new IntroService();

const Intro = () => {
    const intro = service.getIntro();
    return (
        <div id="introduction">
            { intro }
        </div>
    )
}

export default Intro;