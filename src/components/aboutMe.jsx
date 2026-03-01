
import profilePhoto from '../assets/MarkTan.png'
import facebookIcon from '../assets/facebook.png'
import instagramIcon from '../assets/instagram.png'
import githubIcon from '../assets/github.png'
import tarrotCard1 from '../assets/tarrotcard1.png'
import tarrotCard2 from '../assets/tarrotcard2.png'

function AboutMe(){
    return( <div className="main-content">
              <div id="about-me-container">
                <div className="name">Mark Andre Alfredo Tan
                    <div className="subtitle">A cs student from Ateneo de Davao University</div>
                </div>
                <div className="photo"><img src={profilePhoto} alt="Profile Photo"/></div>
              </div>
              <div className="infoCards">
                <div className="card card-1">
                  <h3>Basic Information</h3>
                  <ul>
                    <li>Third Year</li>
                    <li>Computer Science Student</li>
                    <li>March 7 2004 (21 Years Old)</li>
                  </ul>
                </div>
                <div className="card card-2">
                  <h3>Who am I?</h3>
                  <p>Hello, I am Mark Andre Alfredo Tan, currently enrolled in BS-CS in Ateneo de Davao University. In terms of hobbies outside of classic schoolworks, I work on motion graphics. </p>
                </div>
                <div className="card card-3">
                  <h3>Interests</h3>
                  <ul>
                    <li>Motion Graphics</li>
                    <li>Coding</li>
                    <li>Computer Games</li>
                  </ul>
                </div>
                <div id="socmedLinks">
                  <a href="https://www.facebook.com/markii.muchii.1/" target="_blank" rel="noopener noreferrer" className="social-link">
                    <img src={facebookIcon} alt="Facebook" />
                  </a>
                  <a href="https://www.instagram.com/markotofu/" target="_blank" rel="noopener noreferrer" className="social-link">
                    <img src={instagramIcon} alt="Instagram" />
                  </a>
                  <a href="https://github.com/markotofu" target="_blank" rel="noopener noreferrer" className="social-link">
                    <img src={githubIcon} alt="GitHub" />
                  </a>
                </div>
              </div>
    
            </div>)
}

export default AboutMe