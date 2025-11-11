const axios = require('axios');

async function main() {
  try {
    const res1 = await axios.post("https://bfhldevapigw.healthrx.co.in/hiring/generateWebhook/JAVA", {
        name:"Anuj R Kalose",
        regno:"U25UV22T029006",
        email:"anuj.kalose@gmail.com"
    });

    console.log("Webhook response:", res1.data);

    const webhook= res1.data.webhook;
    const token= res1.data.accessToken;
    const finalQuery = 
    `SELECT 
    E1.EMP_ID,E1.FIRST_NAME,E1.LAST_NAME,D.DEPARTMENT_NAME,COUNT(E2.EMP_ID) AS YOUNGER_EMPLOYEES_COUNT
    FROM EMPLOYEE E1
    JOIN DEPARTMENT D 
    ON E1.DEPARTMENT = D.DEPARTMENT_ID
    LEFT JOIN EMPLOYEE E2 
    ON E1.DEPARTMENT = E2.DEPARTMENT
    AND E2.DOB > E1.DOB
    GROUP BY E1.EMP_ID, E1.FIRST_NAME, E1.LAST_NAME, D.DEPARTMENT_NAME
    ORDER BY E1.EMP_ID DESC;`;

    const res2 = await axios.post(webhook, { finalQuery }, {
      headers: {
        Authorization: token,
        "Content-Type": "application/json"
      }
    });
    console.log("Submission response:", res2.data);
    
  } catch (e) {
    console.log("Error:", e.message);
  }
}

main();