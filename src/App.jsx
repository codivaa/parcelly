import { useState } from "react";
import "./App.css";


function StepOne() {
  return (
    <div className="step-wrapper">
      <img src="/send-step1.png" className="step-image" alt="Send step 1" />

    </div>
  );
}



function StepTwo() {
  return (
          <img src="/send-step2.png" className="step-image" />

  );
}

function StepThree() {
  return (
          <img src="/send-step3.png" className="step-image" />

  );
}
function StepFour() {
  return (
         <img src="/send-step4.png" className="step-image" />

  );
}
function StepFive() {
  return (
       <img src="/send-step5.png" className="step-image" />

  );
}
function ReceiveStepOne() {
  return (
         <img src="/recieve-step1.png" className="step-image" />

  );
}
function ReceiveStepTwo() {
  return (
             <img src="/recieve-step2.png" className="step-image" />

  );
}
function ReceiveStepThree() {
  return (
          <img src="/recieve-step3.png" className="step-image" />

  );
}
function ReceiveStepFour() {
  return (
            <img src="/recieve-step4.png" className="step-image" />

  );
}
function ReceiveStepFive() {
  return (
     <img src="/recieve-step5.png" className="step-image" />

  );
}



function App() {
  const [page, setPage] = useState("home");
const [showNotification, setShowNotification] = useState(false);
const [showTimeline, setShowTimeline] = useState(false);
const [receiveStep, setReceiveStep] = useState(1);

  // LOGIN PAGE
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const USERS = [
  { email: "admin@gmail.com", role: "admin" },
  { email: "user@gmail.com", role: "user" },
  { email: "client@gmail.com", role: "user" }
];
const [timelineOpen, setTimelineOpen] = useState(true);
const [sendStep, setSendStep] = useState(1);
const [userTrackOverlayOpen, setUserTrackOverlayOpen] = useState(false);

// ADMIN SETUP (ADD ONLY)
const [email, setEmail] = useState("");
const [adminTimelineOpen, setAdminTimelineOpen] = useState(false);
const [adminOverlayOpen, setAdminOverlayOpen] = useState(false);




if (page === "login") {

  return (
    <div className="login-page">
      <div className="login-left">
        <img src="/signup.png" alt="Delivery" />
      </div>

      <div className="login-right">
        <img src="/logop.png" alt="Delivery" />
        <h3>Welcome Back</h3>
    <div className="google-login">
  <img src="/google.png" alt="Google login" />
</div>

<input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
  className="auth-btn-login"
onClick={() => {
  const user = USERS.find(
    (u) => u.email === email.trim().toLowerCase()
  );

  if (user && password === "123") {
    setError("");

    if (user.role === "admin") {
      setPage("admin-dashboard");
    } else {
      setPage("dashboard");
    }

  } else {
    setError("Invalid email or password");
  }
}}
>
  Login
</button>
{error && (
  <p style={{ color: "red", marginTop: "10px" }}>
    {error}
  </p>
)}



       
        <p className="auth-text">
          Don’t have an account? <span>Sign Up here</span>
        </p>
<p className="auth-text">
  Forgot your password?{" "}
  <span
    onClick={() => {
      console.log("RESET CLICKED");
      setPage("reset-email");
    }}
    className="reset-link"
  >
    Reset here
  </span>
</p>



        
      </div>
    </div>
  );
  
}
if (page === "admin-dashboard") {
  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />

        <div className="menu">
          <p className="menu-title">Overview</p>

         <button className="menu-item" onClick={() => setPage("admin-dashboard")}>
            Dashboard
          </button>


         <button className="menu-item" onClick={() => setPage("admin-track")}>
            Track
          </button>

                  <button
          className="menu-item"
          onClick={() => setPage("admin-history")}
        >
          History
        </button>



          <p className="menu-title">Others</p>

          <button
            className="menu-item"
            onClick={() => setPage("admin-profile")}
          >
            Profile
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="dash-main">
        {/* TOP BAR */}
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img
              src="/avatar.png"
              alt="User"
              className="top-avatar"
            />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>

        {/* ADMIN CONTENT */}
          <section className="ongoing-errand">
    <img
      src="/ongoing-errand.png"   // 👈 first image
      alt="Ongoing Errand"
      className="full-width-card clickable"
  onClick={() => setPage("admin-errands")}
/>
  </section>

  {/* NEAREST ERRANDS */}
  <section className="nearest-errands">
    <img
      src="/nearest-errands.png"  // 👈 second image
      alt="Nearest Errands"
      className="full-width-card"
    />
  </section>
</main>

    </div>
  );
}
if (page === "admin-errands") {
  return (
    <div className="dashboard">
      {/* SIDEBAR */}
         <div className="admin-errands-list">
<img
  src="/errand-1.png"
  alt="Errand 1"
  className="clickable"
  onClick={() => {
    setSelectedErrand("errand-1");
    setPage("admin-errand-details");
  }}
/>

<img
  src="/errand-2.png"
  alt="Errand 2"
  className="clickable"
  onClick={() => {
    setSelectedErrand("errand-2");
    setPage("admin-errand-details");
  }}
/>


<img
  src="/errand-3.png"
  alt="Errand 2"
  className="clickable"
  onClick={() => {
    setSelectedErrand("errand-2");
    setPage("admin-errand-details");
  }}
/>          <img src="/errand-4.png" alt="Errand 4" />
          <img src="/errand-5.png" alt="Errand 5" />
          <img src="/errand-6.png" alt="Errand 6" />
          <img src="/errand-7.png" alt="Errand 6" />
          <img src="/errand-8.png" alt="Errand 6" />
          <img src="/errand-9.png" alt="Errand 6" />
          <img src="/errand-10.png" alt="Errand 6" />
          <img src="/errand-11.png" alt="Errand 6" />
          <img src="/errand-12.png" alt="Errand 6" />
          <img src="/errand-13.png" alt="Errand 6" />

        </div>
  {/* BACK BUTTON */}
  <button
    className="back-btn"
    onClick={() => setPage("admin-dashboard")}
  >
    ← Back
  </button>
     
      
    </div>
  );
}

if (page === "admin-track") {
  return (
    <div className="dashboard">
      {/* SIDEBAR — SAME AS DASHBOARD */}
      <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />

        <div className="menu">
          <p className="menu-title">Overview</p>

          <button
            className="menu-item"
            onClick={() => setPage("admin-dashboard")}
          >
            Dashboard
          </button>

          <button className="menu-item active">
            Track
          </button>

          <button
          className="menu-item"
          onClick={() => setPage("admin-history")}
        >
          History
        </button>


          <p className="menu-title">Others</p>
         <button
            className="menu-item"
            onClick={() => setPage("admin-profile")}
          >
            Profile
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN — SAME TOP BAR */}
      <main className="dash-main">
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="User" className="top-avatar" />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>

<div className="dash-time-row right-align">
  <span className="dash-time">
    {new Date().toLocaleString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })}
  </span>

<button
  className={`timeline-togle ${adminTimelineOpen ? "open" : ""}`}
  onClick={() => setAdminTimelineOpen(!adminTimelineOpen)}
>
  ▾
</button>

</div>


  <div className="track-map">
  {/* MAP */}
  <img
    src="/admin-track-map.png"
    alt="Admin Tracking Map"
    className="track-map-img"
  />

  {/* FIRST OVERLAY — ALWAYS VISIBLE (TOP RIGHT) */}
  <img
    src="/admin-track-timeline.png"
    alt="Timeline"
    className="track-overlay-top-right clickable"
    onClick={() => setAdminOverlayOpen(!adminOverlayOpen)}
  />

  {/* SECOND OVERLAY — SHOW ONLY WHEN FIRST IS CLICKED */}
  {adminOverlayOpen && (
    <img
      src="/admin-track-details.png"
      alt="Details"
      className="track-overlay-details clickable"
      onClick={() => setAdminOverlayOpen(false)}
    />
  )}
</div>


      </main>
    </div>
  );
}


if (page === "admin-history") {
  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />

        <div className="menu">
          <p className="menu-title">Overview</p>

          <button
            className="menu-item"
            onClick={() => setPage("admin-dashboard")}
          >
            Dashboard
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("admin-track")}
          >
            Track
          </button>


          <button
            className="menu-item"
            onClick={() => setPage("admin-history")}
          >
            History
          </button>


          <p className="menu-title">Others</p>

          <button
            className="menu-item"
            onClick={() => setPage("admin-profile")}
          >
            Profile
          </button>


          <button
            className="menu-item"
            onClick={() => setPage("login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="dash-main">
        {/* TOP BAR */}
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="Admin" className="top-avatar" />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>

        {/* PROFILE CONTENT */}
      <div className="admin-profile-image">
    <img
      src="/admin-profile.png"
      alt="Admin Profile"
      className="full-width-card"
    />
  </div>
      </main>
    </div>
  );
}

if (page === "admin-profile") {
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />

        <div className="menu">
          <p className="menu-title">Overview</p>

          <button
            className="menu-item"
            onClick={() => setPage("admin-dashboard")}
          >
            Dashboard
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("admin-track")}
          >
            Track
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("admin-history")}
          >
            History
          </button>

          <p className="menu-title">Others</p>

          <button className="menu-item active">
            Profile
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="dash-main">

        {/* TOP BAR */}
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="Admin" className="top-avatar" />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="admin-profile-card">

          {/* AVATAR + RATING */}
          <div className="profile-header">
            <img src="/guy.png" alt="Admin" className="profile-avatar" />
          </div>

          {/* FORM GRID */}
          <div className="profile-form">

            <div>
              <label>First Name</label>
              <input type="text" />
            </div>

            <div>
              <label>Last Name</label>
              <input type="text" />
            </div>

            <div>
              <label>Email Address</label>
              <input type="text" />
            </div>

            <div>
              <label>Phone Number</label>
              <input type="text" placeholder="+234 800000000" />
            </div>

            <div>
              <label>Street Address</label>
              <input type="text" />
            </div>

            <div>
              <label>City/Town</label>
              <input type="text" />
            </div>

            <div>
              <label>State</label>
              <input type="text" />
            </div>

            <div>
              <label>Postal Code</label>
              <input type="text" />
            </div>

          </div>

          {/* SAVE BUTTON */}
          <div className="profile-save">
            <button className="primary-btn">Save Changes</button>
          </div>

        </div>
      </main>
    </div>
  );
}



if (page === "reset-email") {
  return (
    <div className="reset-page">
      <div className="reset-image">
        <img src="/signup.png" alt="Delivery" />
      </div>

      <div className="reset-box">
        <img src="/logop.png" className="" />

        <h3>Reset your password</h3>

        <input type="email" placeholder="Email Address" />

        <button
          className="reset-btn"
          onClick={() => setPage("reset-confirm")}
        >
          Send reset instructions
        </button>

        <button className="reset-back" onClick={() => setPage("login")}>
          ← Back to Login
        </button>
      </div>
    </div>
  );
}

if (page === "reset-confirm") {
  return (
    <div className="reset-page">
      <div className="reset-image">
        <img src="/signup.png" alt="Delivery" />
      </div>

      <div className="reset-box">
        <img src="/logop.png" className="" />

        <h3>Reset your password</h3>

        <input type="password" placeholder="New Password" />
        <input type="password" placeholder="Confirm Password" />

        <button
          className="reset-btn"
          onClick={() => setPage("reset-success")}
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}


if (page === "reset-success") {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <img src="/password-success.png" alt="Password Reset" />

      
        <button
          className="auth-btn"
          onClick={() => setPage("dashboard")}
        >
          Continue
        </button>
      </div>
    </div>
  );
}




  // SIGNUP PAGE
if (page === "signup") {
  return (
    <div className="auth-container">
      {/* LEFT IMAGE */}
      <div className="auth-image">
        <img src="/signup.png" alt="Delivery" />
      </div>

      {/* RIGHT FORM */}
      <div className="auth-form">
        <img src="/logop.png" alt="Delivery" />
      

       <div className="acct-form"> 
        <h2>Create your account</h2>
         </div>
       

        <div className="google-btn">
        <img src="/google.png" alt="Delivery" />
        </div>

      

        <input placeholder="First Name" />
        <input placeholder="Last Name" />
        <input placeholder="Email Address" />
        <input placeholder="Phone Number" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button
          className="auth-btn"
          onClick={() => setPage("verify-email-success")}
        >
          Sign Up
        </button>

        <p className="auth-link">
          Already have an account?{" "}
          <span onClick={() => setPage("dashboard")}>
            Log in here
          </span>
        </p>
        

        <button className="back-btn" onClick={() => setPage("home")}>
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
if (page === "verify-email-success") {
  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <img src="/email-success.png" alt="Email Sent" />

       
        <button
          className="auth-btn"
          onClick={() => setPage("dashboard")}
        >
          Continue
        </button>
      </div>
    </div>
  );




}
// SEND PAGE
if (page === "send") {
  return (
    <div className="send-page">
      {/* HEADER */}
      <button className="back-link" onClick={() => setPage("dashboard")}>
        ← Back
      </button>

      <h2>Send a Package</h2>
      <p className="subtitle">
        Swiftly send your packages with Neighbourhood Help
      </p>

     

      {/* STEP CONTENT */}
      <div className="send-card">
        {sendStep === 1 && <StepOne />}
        {sendStep === 2 && <StepTwo />}
        {sendStep === 3 && <StepThree />}
        {sendStep === 4 && <StepFour />}
        {sendStep === 5 && <StepFive />}
      </div>

      {/* NAVIGATION */}
      <div className="step-actions">
        {sendStep > 1 && (
          <button
            className="secondary-btn"
            onClick={() => setSendStep(sendStep - 1)}
          >
            Back
          </button>
        )}

        <button
          className="primary-btn"
          onClick={() => {
            if (sendStep < 5) {
              setSendStep(sendStep + 1);
            } else {
              setPage("dashboard"); // finish
            }
          }}
        >
          {sendStep < 5 ? "Next step" : "Done"}
        </button>
      </div>
    </div>
  );
}


// RECEIVE PAGE
if (page === "receive") {
  return (
    <div className="send-page">
      <button className="back-link" onClick={() => setPage("dashboard")}>
        ← Back
      </button>

      <h2>Receive a Package</h2>

      

      <div className="send-card">
        {receiveStep === 1 && <ReceiveStepOne />}
        {receiveStep === 2 && <ReceiveStepTwo />}
        {receiveStep === 3 && <ReceiveStepThree />}
        {receiveStep === 4 && <ReceiveStepFour />}
        {receiveStep === 5 && <ReceiveStepFive />}

      </div>

      <div className="step-actions">
        {receiveStep > 1 && (
          <button
            className="secondary-btn"
            onClick={() => setReceiveStep(receiveStep - 1)}
          >
            Previous step
          </button>
        )}

        <button
          className="primary-btn"
          onClick={() => {
            if (receiveStep < 5) {
              setReceiveStep(receiveStep + 1); // ✅ ONLY THIS
            } else {
              setPage("dashboard"); // ✅ exit only at the end
            }
          }}
        >
          {receiveStep < 4 ? "Next step" : "Done"}
        </button>
      </div>
    </div>
  );
}


if (page === "dashboard") {
  return (
     <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />

        <div className="menu">
          <p className="menu-title">Overview</p>
          <button className="menu-item active">Dashboard</button>
          <button className="menu-item" onClick={() => setPage("track")}>
            Track
          </button>

          <p className="menu-title">Others</p>
          <button className="menu-item" onClick={() => setPage("profile")}>
            Profile
          </button>
          <button className="menu-item" onClick={() => setPage("logout")}>
            Logout
          </button>
        </div>
      </aside>


              {/* MAIN */}

      {/* MAIN */}
      <main className="dash-main">
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="User" className="top-avatar" />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>

        {/* DASHBOARD CONTENT HERE */}
              {/* SEND & RECEIVE */}
        <div className="action-row">
       <img
  src="/send.png"
  alt="Send package"
  className="action-image clickable"
  onClick={() => {
    setSendStep(1);
    setPage("send");
  }}
/>
      <img
  src="/receive.png"
  alt="Receive package"
  className="action-image clickable"
  onClick={() => {
    setReceiveStep(1);   // reset to step 1
    setPage("receive");
  }}
/>

        </div>
        
                  {/* TRACKING ACTIVITY IMAGE */}
      <div className="dash-single-image tracking-img">
        <img src="/tracking.png" alt="Tracking Activity" />
      </div>

      {/* ONGOING NEGOTIATION IMAGE */}
      <div className="dash-single-image negotiation-img">
        <img src="/negotiation.png" alt="Ongoing Negotiation" />
      </div>

      </main>

        {/* NOTIFICATION OVERLAY */}
          
        {showNotification && (
        <div className="notification-side">
          <button
            className="notification-close"
            onClick={() => setShowNotification(false)}
          >
            ×
          </button>

          <img
            src="/Notification.png"
            alt="notification"
            className="notification-image"
          />
        </div>
      )}
    </div>
    
  );

  
}
if (page === "track") {
  return (
    <div className="dashboard">
       <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />
      <div className="menu">
  <p className="menu-title">Overview</p>

  <button
    className={`menu-item ${page === "dashboard" ? "active" : ""}`}
    onClick={() => setPage("dashboard")}
  >
    Dashboard
  </button>

  <button
    className={`menu-item ${page === "track" ? "active" : ""}`}
    onClick={() => setPage("track")}
  >
    Track
  </button>

  <p className="menu-title">Others</p>

  <button
    className={`menu-item ${page === "profile" ? "active" : ""}`}
    onClick={() => setPage("profile")}
  >
    Profile
  </button>

  <button
    className="menu-item"
    onClick={() => setPage("login")}
  >
    Logout
  </button>
</div>

    
      </aside>

            {/* MAIN */}
      <main className="dash-main">
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="User" className="top-avatar" />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>
<div className="dash-time-row">
  <span className="dash-time">
    {new Date().toLocaleString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })}
  </span>
  <button
  className={`timeline-togle ${adminTimelineOpen ? "open" : ""}`}
  onClick={() => setAdminTimelineOpen(!adminTimelineOpen)}
>
  ▾
</button>


  <span className="dash-arrow">⌄</span>
</div>

        <div className="track-map">
            <img src="/map.png" alt="Map" />



  <img
    src="/track-timeline.png"
    alt="Timeline"
    className="user-track-overlay-top-right"
    onClick={() => setUserTrackOverlayOpen(true)}
  />

  {userTrackOverlayOpen && (
    <img
      src="/timeline.png"
      alt="Details"
      className="user-track-overlay-details"
      onClick={() => setUserTrackOverlayOpen(false)}
    />
  )}









          </div>
             {/* RIGHT HISTORY */}
        
      

      </main>
       
    </div>
    
  );
}
if (page === "profile") {
  return (
    <div className="dashboard">
      
      {/* SIDEBAR */}
      <aside className="sidebar">
<img src="/logop.png" className="brand-logo" />

        <div className="menu">
          <p className="menu-title">Overview</p>

          <button
            className="menu-item"
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("track")}
          >
            Track
          </button>

          <p className="menu-title">Others</p>

          <button className="menu-item active">
            Profile
          </button>

          <button
            className="menu-item"
            onClick={() => setPage("login")}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="dash-main">

        {/* TOP BAR */}
        <div className="dash-top">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="User" className="top-avatar" />
            <button
              className="floating-bell"
              onClick={() => setShowNotification(true)}
            >
              🔔
            </button>
          </div>
        </div>

        {/* PROFILE CARD */}
        <div className="user-profile-card">

          {/* AVATAR */}
          <div className="profile-header">
            <img src="/girl.png" className="profile-avatar" />
          </div>

          {/* FORM */}
          <div className="profile-form">

            <div>
              <label>First Name</label>
              <input type="text" />
            </div>

            <div>
              <label>Last Name</label>
              <input type="text" />
            </div>

            <div>
              <label>Email Address</label>
              <input type="text" />
            </div>

            <div>
              <label>Phone Number</label>
              <input type="text" placeholder="+234 800000000" />
            </div>

            <div>
              <label>Street Address</label>
              <input type="text" />
            </div>

            <div>
              <label>City/Town</label>
              <input type="text" />
            </div>

            <div>
              <label>State</label>
              <input type="text" />
            </div>

            <div>
              <label>Postal Code</label>
              <input type="text" />
            </div>

          </div>

          {/* SAVE BUTTON */}
          <div className="profile-save">
            <button className="primary-btn">Save Changes</button>
          </div>

        </div>
      </main>
    </div>
  );
}

  
      












  // HOME / LANDING PAGE
  return (
    <div>
      {/* Top Navigation */}
      <header className="nav">
<img src="/logop.png" className="brand-logo" />

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">How it Works</a>
          <a href="#">Services</a>
        </nav>

        <div className="nav-actions">
          <button
            className="login-btn"
            onClick={() => setPage("login")}
          >
            Log In
          </button>

          <button
            className="signup-btn"
            onClick={() => setPage("signup")}
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Two Images Section */}
      <section className="two-images">
        <img src="/left.png" alt="Left visual" />
        <img src="/right.png" alt="Right visual" />
      </section>

      <section className="neighbourhood-bg">
        <img src="/neighbourhood.png" alt="" />
      </section>

      <section className="woman-bg">
        <img src="/woman.png" alt="" />
      </section>

      <section className="join">
        <img src="/join.png" alt="" />
      </section>

      <section className="under">
        <img src="/under.png" alt="" />
      </section>
    </div>
    
  );
}


export default App;


