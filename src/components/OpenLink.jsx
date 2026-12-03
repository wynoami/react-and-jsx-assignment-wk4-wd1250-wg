import open from "../assets/open.svg"

function OpenLink({ link }) {
    return (
        <a href={link} target="_blank" rel="noopener noreferrer">
            <img src={open} alt="Open link in new tab" />
        </a>
    )
}

export default OpenLink