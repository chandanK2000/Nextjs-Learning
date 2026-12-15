"use client";
import { useRouter } from "next/navigation";
import Header from "../_components/Header";

const ContactPage = () => {

    const routers=useRouter();

    const gottoHomePage=()=>{
        routers.push("/");
    }
  return (
    <>
      {/* Internal CSS */}
      <style>{`
        .contactSection {
          padding: 60px 20px;
          background-color: #f8fafc;
          min-height: 70vh;
        }

        .contactContainer {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .contactTitle {
          color: #0f172a;
          font-size: 38px;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .contactDescription {
          color: #64748b;
          font-size: 16px;
          line-height: 1.8;
          margin-bottom: 35px;
        }

        .contactCard {
          background-color: white;
          padding: 30px;
          margin-bottom: 25px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          text-align: left;
        }

        .contactCard h2 {
          color: #2563eb;
          font-size: 22px;
          margin-bottom: 15px;
        }

        .contactCard p {
          color: #475569;
          font-size: 15px;
          line-height: 1.8;
        }

        .contactLink {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
        }

        .contactLink:hover {
          text-decoration: underline;
        }

        @media (max-width: 600px) {
          .contactTitle {
            font-size: 30px;
          }

          .contactCard {
            padding: 20px;
          }
        }
      `}</style>

      <section className="contactSection">
        {/* Reusable component from Next.js Private Folder (_components) */}
        <Header/>
        <p style={{ textAlign: "center", color: "#64748b", marginTop: "15px" }}>
  (Header imported from _components – Next.js Private Folder)
</p>
        <div className="contactContainer">
          <h1 className="contactTitle">Contact Us (Internal Css Here)</h1>
          <button className="btn btn-primary my-2" onClick={gottoHomePage}>Go to Home page</button>

          <p className="contactDescription">
            Thank you for visiting my Next.js learning project.
            If you have any questions, suggestions, or feedback,
            feel free to get in touch.
          </p>

          <div className="contactCard">
            <h2>Get in Touch</h2>

            <p>
              Email:{" "}
              <a
                className="contactLink"
                href="mailto:your-email@example.com"
              >
                your-email@example.com
              </a>
            </p>

            <p>
              GitHub:{" "}
              <a
                className="contactLink"
                href="https://github.com/your-github-username"
                target="_blank"
                rel="noreferrer"
              >
                github.com/your-github-username
              </a>
            </p>
          </div>

          <div className="contactCard">
            <h2>Send Your Feedback</h2>

            <p>
              I am continuously learning and improving my skills.
              Your feedback and suggestions are always welcome.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
