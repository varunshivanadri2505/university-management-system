import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css'; // We will use an external CSS file for cleanliness

const HomePage = () => {
    const navigate = useNavigate();
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    // This useEffect hook replicates the logic from your script.js file
    useEffect(() => {
        // --- Image Carousel Logic ---
        let slideIndex = 1;
        let slideInterval;

        function showSlides(n) {
            let slides = document.getElementsByClassName("carousel-slide");
            let dots = document.getElementsByClassName("dot");
            if (slides.length === 0 || dots.length === 0) return;

            if (n > slides.length) { slideIndex = 1; }
            if (n < 1) { slideIndex = slides.length; }

            for (let i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            for (let i = 0; i < dots.length; i++) {
                dots[i].className = dots[i].className.replace(" active", "");
            }

            slides[slideIndex - 1].style.display = "block";
            dots[slideIndex - 1].className += " active";
        }

        function plusSlides(n) {
            showSlides(slideIndex += n);
        }

        function currentSlide(n) {
            showSlides(slideIndex = n);
        }
        
        // Make functions available globally for the inline onclick handlers
        window.plusSlides = plusSlides;
        window.currentSlide = currentSlide;

        showSlides(slideIndex);
        slideInterval = setInterval(() => plusSlides(1), 5000); // Change image every 5 seconds

        // --- Smooth Scroll Navigation Logic ---
        document.querySelectorAll('nav.nav-links ul li a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 10;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Cleanup function to remove interval and global functions when component unmounts
        return () => {
            clearInterval(slideInterval);
            delete window.plusSlides;
            delete window.currentSlide;
        };
    }, []); // Empty dependency array means this runs once when the component mounts

    const handleLoginNavigation = (path) => {
        setDropdownOpen(false);
        navigate(path);
    };

    return (
        <div className="mru-homepage">
            <header className="navbar">
                <div className="logo">
                    <img src="https://static.wixstatic.com/media/6685d7_3d4e7a3b47f645e6b8cada0ebadaae63~mv2.png/v1/fill/w_424,h_100,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/MRU-Logo2.png" alt="Malla Reddy University Logo" />
                </div>
                <nav className="nav-links">
                    <ul>
                        <li><a href="#home-section">Home</a></li>
                        <li><a href="#placements">Placements</a></li>
                        <li><a href="#facilities">Facilities</a></li>
                        {/* UPDATED: This now navigates to the alumni login page */}
                        <li><a href="/alumni-login" onClick={(e) => { e.preventDefault(); navigate('/alumni-login'); }}>Alumni Network</a></li>
                        <li><a href="#achievements">Achievements</a></li>
                        <li><a href="#about-us">About Us</a></li>
                    </ul>
                </nav>
                <div className="login-dropdown" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
                    <button className="login-btn">Login <span className="arrow-down"></span></button>
                    {isDropdownOpen && (
                        <div className="dropdown-content">
                            <a href="#" onClick={() => handleLoginNavigation('/student-login')}>Student</a>
                            <a href="#" onClick={() => handleLoginNavigation('/faculty-login')}>Faculty</a>
                            <a href="#" onClick={() => handleLoginNavigation('/admin-login')}>Admin</a>
                            {/* UPDATED: Added Alumni login option */}
                            <a href="#" onClick={() => handleLoginNavigation('/alumni-login')}>Alumni</a>
                        </div>
                    )}
                </div>
            </header>

            <section className="carousel-section">
                <div className="carousel-container">
                    <div className="carousel-slide fade"><img src="/c1.png" alt="Campus View 1" /><div className="carousel-caption">Welcome to Malla Reddy University!</div></div>
                    <div className="carousel-slide fade"><img src="/c3.png" alt="Campus View 2" /><div className="carousel-caption">Explore Our State-of-the-Art Facilities</div></div>
                    <div className="carousel-slide fade"><img src="/c2.png" alt="Campus View 3" /><div className="carousel-caption">Join Our Vibrant Student Community</div></div>
                    <a className="prev" onClick={() => window.plusSlides(-1)}>&#10094;</a>
                    <a className="next" onClick={() => window.plusSlides(1)}>&#10095;</a>
                </div>
                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <span className="dot" onClick={() => window.currentSlide(1)}></span>
                    <span className="dot" onClick={() => window.currentSlide(2)}></span>
                    <span className="dot" onClick={() => window.currentSlide(3)}></span>
                </div>
            </section>
            
            <div id="home-section" style={{paddingTop: '60px', marginTop: '-60px'}}></div>
            <section className="info-section home-content">
                <h2 style={{ color: '#ffd700', textAlign: 'center' }}>Discover Malla Reddy University</h2>
                <div className="about-mru-container">
                    <div className="mru-logo-column">
                        <img src="/images-removebg-preview.png" alt="Malla Reddy University Main Logo" className="mru-main-logo" />
                    </div>
                    <div className="about-mru-text-column">
                        <h3>About Malla Reddy University</h3>
                        <p>Malla Reddy University, Hyderabad (As per Telangana State Private Universities Act No. 13 of 2020) was established in the year 2020. It is offering industry-focused specialised Undergraduate and Postgraduate courses with the aim of providing Quality Higher Education on par with International standards. It persistently seeks and adopts innovative methods to improve the quality of higher education on a consistent basis.</p>
                    </div>
                </div>
                <div className="mission-vision-container">
                    <div className="mru-mission">
                        <h3>Our Mission</h3>
                        <p>To provide high-quality, industry-relevant education that fosters innovation, research, and critical thinking, preparing students to be globally competent professionals and responsible citizens.</p>
                    </div>
                    <div className="mru-vision">
                        <h3>Our Vision</h3>
                        <p>To emerge as a premier university globally recognized for academic excellence, cutting-edge research, and a commitment to societal development.</p>
                    </div>
                </div>
            </section>

            <div id="placements" style={{paddingTop: '60px', marginTop: '-60px'}}></div>
            <section className="info-section">
                <h2>Placements</h2>
                <p>Malla Reddy University boasts a robust placement cell dedicated to securing bright futures for its students. We have strong ties with leading national and international companies, ensuring excellent placement opportunities across various disciplines.</p>
                <ul>
                    <li><strong>Top Recruiters:</strong>Tech Mahindra, TCS, Infosys, Wipro, Capgemini, Amazon, IBM, Cognizant, and many more.</li>
                    <li><strong>Placement Training:</strong> Extensive training on aptitude, soft skills, interview preparation, and technical skills.</li>
                    <li><strong>Internship Opportunities:</strong> Partnerships with industries for valuable internship experiences.</li>
                </ul>
            </section>

            <div id="facilities" style={{paddingTop: '60px', marginTop: '-60px'}}></div>
            <section className="info-section">
                <h2>Facilities</h2>
                <div className="facilities-cards-container">
                    <div className="facility-card"><h3>Laboratories</h3><p>World-class laboratories give learning a practical dimension.</p></div>
                    <div className="facility-card"><h3>Library</h3><p>Libraries have excellent resources for reference and study.</p></div>
                    <div className="facility-card"><h3>Computing Facility</h3><p>Advanced Computer labs with modern computing and latest software.</p></div>
                    <div className="facility-card"><h3>Innovation Center</h3><p>A State-of-the-art Innovation center to take companies from idea to market.</p></div>
                </div>
            </section>

            {/* This section now serves as an anchor point for scrolling, but the main nav link goes to the login page */}
            <div id="alumni" style={{paddingTop: '60px', marginTop: '-60px'}}></div>
            <section className="info-section">
                <h2>Alumni Network</h2>
                <p>The Malla Reddy University Alumni Association is a vibrant and active community that connects graduates worldwide. Our alumni are our ambassadors, making significant contributions in various fields globally.</p>
            </section>

            <div id="achievements" style={{paddingTop: '60px', marginTop: '-60px'}}></div>
            <section className="info-section">
                <h2>Achievements</h2>
                <p>Malla Reddy University prides itself on a legacy of academic and research excellence, consistently achieving milestones in education, innovation, and community service. Our students and faculty have garnered numerous awards and recognitions.</p>
            </section>

            <div id="about-us" style={{paddingTop: '60px', marginTop: '-60px'}}></div>
            <section className="info-section">
                <h2>About Us</h2>
                <p>Malla Reddy University, established with a vision to impart quality education and foster innovation, has grown into a premier institution in India. We are committed to nurturing future leaders and professionals through a blend of rigorous academics, practical exposure, and a focus on ethical values.</p>
                <p>Founded by Dr. Ch. Malla Reddy, a renowned educationist, the university aims to transform lives through education, contributing significantly to society and the nation's progress.</p>
            </section>

            <div className="admissions-button">
                <a href="/admissions" className="admissions-link" onClick={(e) => { e.preventDefault(); navigate('/admissions'); }}>
                    Admissions <span className="arrow-right"></span>
                </a>
            </div>
        </div>
    );
};

export default HomePage;