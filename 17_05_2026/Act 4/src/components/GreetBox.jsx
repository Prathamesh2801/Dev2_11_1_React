import "./GreetBox.css";
import MorningImg from "../assets/image/morning.jpg";
import AfternoonImg from "../assets/image/afternoon.jpg";
const GreetBox = () => {
  // Student Array
  const students = ["Rahul", "Priya", "Aman", "Sneha", "Rohit", "Anjali"];

  // Random Student
  const randomStudent = students[Math.floor(Math.random() * students.length)];

  // Time Logic
  const date = new Date();

  const hour = date.getHours();
  let greeting = "";
  let greetingColor = "";

  if (hour < 12) {
    greeting = "Good Morning";
    greetingColor = "#d97706";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
    greetingColor = "#2563eb";
  } else {
    greeting = "Good Evening";
    greetingColor = "#7c3aed";
  }

  // Internal CSS Object
  const greetingStyle = {
    color: greetingColor,
  };

  return (
    <div
      className="greet-box"
      style={{
        background: `url(${AfternoonImg}) center/cover  no-repeat`,
        filter: 'brightness(0.5)',
      }}
    >
      <h2 style={greetingStyle}>{greeting}</h2>
      {/* <img src={MorningImg} alt="" style={{ width: "100%" }} /> */}
      <h1>{randomStudent}</h1>

      <p>Welcome To React Learning</p>
    </div>
  );
};

export default GreetBox;
