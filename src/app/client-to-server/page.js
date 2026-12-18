
import StudentForm from "./StudentForm";

export default function ClientToServerPage() {

  return (
    <div style={{ padding: "30px" }}>

      <h1>Client-to-Server Interaction</h1>

      <p>
        Submit the form to execute server-side logic.
      </p>

      <StudentForm />

    </div>
  );
}
