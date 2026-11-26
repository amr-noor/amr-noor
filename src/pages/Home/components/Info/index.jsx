import "./index.css";

const Info = () => <section className="info">
    <img src="/images/avatar.webp" alt="avatar" />
    <div>
        <div className="content">
            <sup>I'm</sup>
            <h1>Amr</h1>
        </div>
        <ul>
            <li>Web Developer</li>
            <li>Cybersecurist</li>
        </ul>
    </div>
    <div>
        <div className="container">
            <p>I'm Amr Mohamed Nour a Full "MERN" Stack Web Developer with more than { new Date().getFullYear() - 2022 } years of experience. I focus on clean code, high performance, modern, responsive and scalable designs and secured Front-End and Back-End.</p>
            <p>I'm new in Cybersecurity field. I learned about Network Security, Ethical Hacking, Red Hat Linux Admin and more. I use tools like Nmap, Nessus, Metasploit and more.</p>
        </div>
    </div>
</section>;

export default Info;