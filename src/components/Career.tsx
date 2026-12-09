import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> milestones
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class X &amp; XII (GSEB)</h4>
                <h5>Shree Swami Narayan Gurukul Bhilad</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed Class X (2020 – 2021) and Class XII GSEB (2022 – 2023),
              building a strong academic base in mathematics and computing.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech, Computer Science &amp; Engineering</h4>
                <h5>Parul University • CGPA: 7.89</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              2023 – 2027 • Core CS coursework in Data Structures &amp;
              Algorithms, OOPs, DBMS, Operating Systems, and Computer Networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Certifications</h4>
                <h5>AWS • NPTEL • Cisco</h5>
              </div>
              <h3>CERTS</h3>
            </div>
            <p>
              AWS Cloud Practitioner Essentials (Amazon Web Services), Computer
              Networks (NPTEL), and Data Analytics Essentials (Cisco Networking
              Academy).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DSA &amp; Live Products</h4>
                <h5>170+ LeetCode • 3 Deployed Apps</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Solved 170+ coding problems across LeetCode and other platforms,
              and shipped FarmTo Marketplace, DevMentor AI, and Wanderlust.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
