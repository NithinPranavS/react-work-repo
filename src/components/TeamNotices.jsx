import React from "react";

function TeamNotices() {
  const notice = "⚠️⚠️ Product Strategy Call @ 11:30 AM!";

  return (
    <div className="card">
      <h2>Team Notices</h2>

      <p className="notice"> {notice}
      </p>
    </div>
  );
}

export default TeamNotices;