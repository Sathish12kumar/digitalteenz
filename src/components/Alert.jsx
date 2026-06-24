import emailjs from "@emailjs/browser";
import { useState } from "react";
import "./alert.css";
import toast from "react-hot-toast";

const Alert = () => {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    msg: "",
  });

  const data = {
    service_id: import.meta.env.VITE_service_id,
    template_id: import.meta.env.VITE_template_id,
    user_id: import.meta.env.VITE_public_key,
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    emailjs
      .send(
        data.service_id,
        data.template_id,
        {
          name: formData.name,
          to_email: formData.email,
          message: formData.msg,
        },
        data.user_id,
      )
      .then((res) => {
        if (res.status == 200) {
          toast.success("Send successfully!");
        } else {
          toast.error("Try again");
        }
      })
      .catch((err) => console.log(err));
  };
  return (
    <div className="alert">
      <h1>Email Alert</h1>
      <p>
        You can use the alert system to send important notifications to users
        quickly and efficiently. It helps deliver real-time updates, ensuring
        that recipients are informed about critical activities or changes in a
        timely manner.
      </p>
      <form onSubmit={sendEmail}>
        <div className="flex">
          <div className="ipt">
            <input
              type="text"
              name="user_name"
              placeholder="Name"
              required
              onChange={(e) =>
                setformData((v) => ({ ...v, name: e.target.value }))
              }
            />
          </div>
          <div className="ipt">
            <input
              type="email"
              id="email"
              required
              name="user_email"
              placeholder="Email"
              onChange={(e) =>
                setformData((v) => ({ ...v, email: e.target.value }))
              }
            />
          </div>
        </div>
        <div className="ipt">
          <select name="Enter alert" required>
            <option value="none" disabled selected>
              Select a alert type
            </option>
            <option value="welcome">Welcome</option>
            <option value="contact_us" disabled>
              Contact Us
            </option>
            <option value="password_reset" disabled>
              Password Reset
            </option>
            <option value="otp" disabled>
              One-Time Password
            </option>
            <option value="order_confirmation" disabled>
              Order Confirmation
            </option>
            <option value="feedback_request" disabled>
              Feedback Request
            </option>
          </select>
        </div>
        <div className="ipt">
          <input type="text" name="subject" required placeholder="Subject" />
        </div>
        <div className="ipt">
          <textarea
            name="message"
            required
            placeholder="Your Message..."
            onChange={(e) =>
              setformData((v) => ({ ...v, msg: e.target.value }))
            }
          />
        </div>

        <button type="submit">Send alert</button>
      </form>
    </div>
  );
};

export default Alert;
