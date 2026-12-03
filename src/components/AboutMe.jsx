import profile from "../assets/profile.jpg"

function AboutMe() {
    return (
        <div className="about-me">
            <img src={profile} alt="Wynoami Glasser" />
            <p>
                Hi, I&apos;m Wynoami Glasser, a Full-Stack Software
                Engineering student at Atlas School in Tulsa, Oklahoma. My favorite 
                technologies to work with are JavaScript, React, and Figma, because 
                I love building interfaces that feel calm and easy to use. Before tech 
                I was a certified life coach, a BFA-trained performer, and a boutique 
                co-owner, so I bring a people-first mindset toeverything I build. After 
                school I want to work in a client-facing front-end or UX/UI role. Outside 
                of school I love gardening, cooking, and curling up with a good book.   
            </p>
        </div>
    )
}

export default AboutMe