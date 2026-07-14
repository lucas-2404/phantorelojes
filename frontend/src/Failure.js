import React from "react";

function Failure() {
  return (
    <div className="text-center mt-5">
      <h1 className="text-danger">❌ Hubo un problema con tu pago</h1>
      <p>Tu pago no pudo completarse. Intenta nuevamente o usa otro método.</p>
    </div>
  );
}

export default Failure;
