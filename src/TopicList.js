import React from 'react';
import { Link } from 'react-router-dom';

const topics = [
  { title: "React Basics", path: "/react-basics" },
  { title: "State and Props", path: "/state-and-props" },
  { title: "React Hooks", path: "/react-hooks" },
];

function TopicList() {
  return (
    <div>
      <h2>Topics</h2>
      <ul>
        {topics.map((topic, index) => (
          <li key={index}>
            <Link to="/about">About</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopicList;
