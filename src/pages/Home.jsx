import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import Footer from '../components/Footer';

export default function Home() {
  const [doctors, setDoctors] = useState([]);
  const [doctorsError, setDoctorsError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      const { data, error } = await supabase.from('doctors').select('*');
      if (error) {
        console.error('Error fetching doctors:', error);
        setDoctorsError('Error loading doctors. Please check the console.');
      } else {
        setDoctors(data || []);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <>
      {/* Home Section */}
      <div className="main-home" id="Home">
        <div className="home">
          <div className="home-left-content">
            <span>welcome to hospital management</span>
            <h2>We take care our<br /> Patients Healths</h2>
            <p className="lorem">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Possimus numquam veniam porro eius, fugiat vero ut ipsum libero
            </p>
            <div className="home-btn">
              <a href="#">Read More</a>
              <a className="homebtnsec" href="#">Appointment</a>
            </div>
          </div>
          <div className="home-right-content">
            <img src="/images/hero2.png" alt="Healthcare Hero" />
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="technology">
        <div className="main-technology">
          {[
            { icon: 'fi fi-tr-hands-heart', title: 'Quality & Safety' },
            { icon: 'fi fi-rr-doctor', title: 'Quality & Safety' },
            { icon: 'fi fi-tr-user-md', title: 'Quality & Safety' },
          ].map((item, idx) => (
            <div className="inner-technology" key={idx}>
              <span></span>
              <i className={item.icon}></i>
              <h2>{item.title}</h2>
              <p>Our Delmont hospital utilizes state of the art technology and employs a team of true experts.</p>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="main-about" id="about">
        <div className="about-heading">About Us</div>
        <div className="inner-main-about">
          <div className="about-inner-content-left">
            <img src="/images/about1.png" alt="About Us" />
          </div>
          <div className="about-inner-content">
            <div className="about-right-content">
              <h2>We're setting Standards in Research <br /> what's more, Clinical Care.</h2>
              <p>
                We provide the most full medical services, so every person could have the opportunity
                to receive qualitative medical help.
              </p>
              <p className="aboutsec-content">
                Our Clinic has grown to provide a world class facility for the treatment of tooth loss, dental
                cosmetics and bore advanced restorative dentistry. We are among
                the most qualified implant providers in the AUS with over 30 years of quality training and
                experience.
              </p>
              <button className="aboutbtn">Read More</button>
            </div>
          </div>
        </div>
      </div>

      {/* Doctors Section */}
      <div className="main-doctors" id="doctors">
        <div className="doctors-heading">
          <h2>Our Doctors</h2>
        </div>
        <div className="main-inner-doctor">
          {doctorsError ? (
            <p style={{ color: 'red', fontSize: '1.6rem' }}>{doctorsError}</p>
          ) : doctors.length === 0 ? (
            <p style={{ fontSize: '1.6rem' }}>No doctors found.</p>
          ) : (
            doctors.map((doctor) => (
              <div className="doc-poster" key={doctor.id}>
                <div className="doc-icons">
                  <i className="fa-solid fa-share"></i>
                  <i className="fa-solid fa-eye"></i>
                  <i className="fa-solid fa-heart"></i>
                </div>
                <img src={doctor.image_url} alt={doctor.name} />
                <div className="doc-details">
                  <h2>{doctor.name}</h2>
                  <a href={doctor.linkedin_url} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href={doctor.instagram_url} target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Services Section */}
      <div className="our-service" id="services">
        <div className="service-heading">
          <h2>Our Services</h2>
        </div>
        <div className="main-services">
          {[
            'fa-solid fa-truck-medical',
            'fa-regular fa-hospital',
            'fa-regular fa-heart',
            'fa-solid fa-notes-medical',
            'fa-solid fa-list-check',
            'fa-solid fa-user-doctor',
          ].map((icon, idx) => (
            <div className="inner-services" key={idx}>
              <div className="service-icon">
                <i className={icon}></i>
              </div>
              <h3>Health Check</h3>
              <p>
                We offer extensive medical procedures to outbound & inbound patients
                what it is and we are very proud achievement staff.
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="main-review" id="reviews">
        <section>
          <div className="review-heading">
            <h1>Our Customers Review</h1>
          </div>
          <div className="main-inner-review">
            <div className="review-inner-content">
              {[
                { img: '/images/pic1.png', name: 'Lara John' },
                { img: '/images/pic2.png', name: 'Lara John' },
                { img: '/images/pic3.png', name: 'Lara John' },
              ].map((review, idx) => (
                <div className="review-box" key={idx}>
                  <img src={review.img} alt={review.name} />
                  <h2>{review.name}</h2>
                  <div className="review-stars">
                    {[...Array(4)].map((_, i) => (
                      <i className="fa-solid fa-star" key={`solid-${i}`}></i>
                    ))}
                    <i className="fa-regular fa-star"></i>
                  </div>
                  <div className="review-text">
                    <p>
                      Optio quod assumenda similique provident aliquid corrupti minima maxime tempore! Quas
                      illo porro fuga consectetur repellat
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}
