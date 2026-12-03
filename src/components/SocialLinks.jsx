import linkedin from "../assets/linkedin.svg"
import github from "../assets/github.svg"

function SocialLinks() {
    return (
        <div className="social-links">
            <a
                href="https://www.linkedin.com/in/wynoami"
                target="_blank"
                rel="noopener noreferrer"
            >
                <img src={linkedin} alt="LinkedIn profile" />
            </a>
            <a
                href="https://github.com/wynoami/react-and-jsx-assignment-wk4-wd1250-wg"
                target="_blank"
                rel="noopener noreferrer"
            >
                <img src={github} alt="Github repository" />
            </a>
        </div>
    )
}

export default SocialLinks