import intro from "./intro.txt?raw";

class IntroService {
  getIntro(): Promise<string> {
    return intro.trim();
  }
}

export default IntroService;