import React from "react";

export default function Table() {
  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Tech</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Jonibek Dev</td>
            <td>React</td>
            <td>95%</td>
          </tr>

          <tr>
            <td>Ali</td>
            <td>JavaScript</td>
            <td>90%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}