import React from "react";

const RoleDashboard = ({ mode, currentRole, onRoleSelect }) => {
  if (mode === "select") {
    return (
      <section>
        <h2>Select Your Role</h2>
        <p>
          Choose a role to see how you can use this platform to spread
          awareness of the Indian Constitution.
        </p>
        <div className="role-buttons">
          <button onClick={() => onRoleSelect("admin")}>Admin</button>
          <button onClick={() => onRoleSelect("educator")}>Educator</button>
          <button onClick={() => onRoleSelect("citizen")}>Citizen</button>
          <button onClick={() => onRoleSelect("legal")}>Legal Expert</button>
        </div>
      </section>
    );
  }

  if (mode === "info") {
    return (
      <section>
        <h2>
          Role information:{" "}
          {currentRole === "admin"
            ? "Admin"
            : currentRole === "educator"
            ? "Educator"
            : currentRole === "citizen"
            ? "Citizen"
            : "Legal Expert"}
        </h2>

        {currentRole === "admin" && (
          <>
            <p>
              As an Admin, you are responsible for the overall health of the
              platform. You verify that every article, quiz and explanation
              reflects the Constitution correctly and follows the latest
              amendments and court decisions.[web:4][web:20]
            </p>
            <p>
              Typical tasks include approving new content, editing inaccurate or
              outdated explanations, assigning roles to new users, monitoring
              quiz performance data and keeping the platform secure.[web:120][web:121][web:122]
            </p>
            <p>
              Admins also coordinate with educators and legal experts, collect
              feedback from citizens, and plan awareness campaigns so that
              constitutional literacy reaches as many people as possible.[web:4][web:7]
            </p>
          </>
        )}

        {currentRole === "educator" && (
          <>
            <p>
              As an Educator, your main work is to convert complex constitutional
              provisions into clear lessons, activities and quizzes that
              different age groups can understand.[web:123][web:127]
            </p>
            <p>
              You design modules on topics like Fundamental Rights, Duties and
              the Preamble, create explanatory videos or slides, organise online
              discussions, and use stories or case studies to show how the
              Constitution works in daily life.[web:123][web:129]
            </p>
            <p>
              Educators also moderate student questions, give feedback on quiz
              results, suggest improvements to the platform, and connect digital
              learning with offline events such as Constitution Day programmes
              or school workshops.[web:119][web:130]
            </p>
          </>
        )}

        {currentRole === "citizen" && (
          <>
            <p>
              As a Citizen, this platform helps you understand your rights,
              such as equality, freedom of expression and protection against
              exploitation, and how to use legal remedies when those rights are
              violated.[web:14][web:134]
            </p>
            <p>
              You can read topic-wise explanations, attempt quizzes to test your
              understanding, join discussions, and learn about your Fundamental
              Duties like respecting national symbols and protecting the unity
              of India.[web:4][web:17]
            </p>
            <p>
              In real life, this knowledge empowers you to participate in
              democracy—question decisions peacefully, file complaints, assist
              others in your community and support campaigns that spread
              constitutional awareness.[web:7][web:135]
            </p>
          </>
        )}

        {currentRole === "legal" && (
          <>
            <p>
              As a Legal Expert, you bring depth to the platform by connecting
              constitutional text with case law and real court decisions. You
              explain doctrines like basic structure, judicial review, and
              reasonable restrictions on Fundamental Rights in simple terms.[web:20][web:135]
            </p>
            <p>
              Legal experts answer advanced questions from users, prepare
              clarifications on recent Supreme Court or High Court judgments,
              and help convert complex legal language into citizen‑friendly
              notes and FAQs.[web:125][web:131]
            </p>
            <p>
              You may also design specialised quizzes for law students, suggest
              updates when the law changes, and guide admins and educators so
              the entire platform stays legally accurate and promotes genuine
              legal literacy.[web:124][web:128]
            </p>
          </>
        )}

        <button onClick={() => onRoleSelect("")}>
          Change role
        </button>
      </section>
    );
  }

  return null;
};

export default RoleDashboard;