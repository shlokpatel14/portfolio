import FadeIn from "./FadeIn";
export default function Projects() {
  return (
    <section id="projects">
      <FadeIn>
      <h2>Projects</h2>

      <div className="grid"   style={{
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
  }}>
        <div className="card">
          <h3>Faculty Review System</h3>
          <p>Full stack system using React, Laravel and MySQL.</p>
          <a href="https://github.com/shlokpatel14/faculty-review-system/tree/master" target="_blank">
            <button>GitHub</button>
          </a>
        </div>

        <div className="card">
          <h3>Fashion Flick</h3>
          <p>A fashion e-commerce website built with React and Node.js.</p>
          <a href="https://github.com/shlokpatel14/Fashion-Flick" target="_blank">
            <button>GitHub</button>
          </a>
      </div>
        <div className="card">
          <h3> Image Transformation using AWS</h3>
          <p>An event-driven serverless system that automatically resizes images <br />
             when uploaded to an Amazon S3 bucket using AWS services.</p>
          <a href="https://github.com/shlokpatel14/EventDrivenImageResizer/tree/main" target="_blank">
            <button>GitHub</button>
          </a>
      </div>
      <div className="card">
          <h3> Hotel Booking Chatbot using Amazon Lex</h3>
          <p>A cloud-based intelligent chatbot built <br />
            using Amazon Lex and AWS Lambda that allows <br />
            users to book hotel rooms through a conversational interface.</p>
          <a href="https://github.com/shlokpatel14/ServerlessHotelBookingBotLex/tree/main" target="_blank">
            <button>GitHub</button>
          </a>
      </div>
      </div>
        </FadeIn>
    </section>
  );
}