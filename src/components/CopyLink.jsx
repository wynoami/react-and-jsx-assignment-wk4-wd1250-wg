import copy from "../assets/copy.svg"

function CopyLink({ link }) {
    const handleClick = () => {
        navigator.clipboard.writeText(link)
    }

    return (
        <img
        className="copy"
        src={copy}
        alt="Copy link to clipboard"
        onClick={handleClick}
        />
    )
}

export default CopyLink