import React from "react";

const Roles = () => {
  return (
    <section>
      <h2>User Roles</h2>
      <h3>Admin</h3>
      <p>
        Admin manages platform content, verifies accuracy, handles user roles
        and ensures that articles and quiz questions reflect current law.[web:13]
      </p>

      <h3>Educator</h3>
      <p>
        Educators create lesson modules, run interactive sessions such as
        discussions or live quizzes, and simplify complex constitutional
        topics for learners.[web:3]
      </p>

      <h3>Citizen</h3>
      <p>
        Citizens browse topics, attempt quizzes, participate in discussions and
        use the platform to understand their rights and responsibilities.[web:13]
      </p>

      <h3>Legal Expert</h3>
      <p>
        Legal experts contribute explanations of articles, clarify doubts
        raised in forums and keep content aligned with judicial
        interpretations.[web:2]
      </p>
    </section>
  );
};

export default Roles;