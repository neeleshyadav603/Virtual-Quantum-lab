import React, { useEffect, useRef } from "react";

export default function BlochSphere({ statevector }) {

  const canvasRef = useRef(null);

  useEffect(() => {

    if (!statevector || statevector.length < 2) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const width = 400;
    const height = 400;

    canvas.width = width;
    canvas.height = height;

    const cx = width / 2;
    const cy = height / 2;
    const r = 120;

    ctx.clearRect(0,0,width,height);

    // Sphere
    ctx.strokeStyle = "#00d4ff";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.arc(cx,cy,r,0,Math.PI*2);
    ctx.stroke();

    // Axis
    ctx.strokeStyle = "#555";

    ctx.beginPath();
    ctx.moveTo(cx-r,cy);
    ctx.lineTo(cx+r,cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx,cy-r);
    ctx.lineTo(cx,cy+r);
    ctx.stroke();

    const alpha = statevector[0];
    const beta = statevector[1];

    const ar = alpha[0];
    const ai = alpha[1];

    const br = beta[0];
    const bi = beta[1];

    const x = 2*(ar*br + ai*bi);
    const y = 2*(ai*br - ar*bi);
    const z = ar*ar + ai*ai - (br*br + bi*bi);

    const px = cx + r*x;
    const py = cy - r*z;

    // Vector
    ctx.strokeStyle = "lime";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(cx,cy);
    ctx.lineTo(px,py);
    ctx.stroke();

    // Endpoint
    ctx.fillStyle = "lime";

    ctx.beginPath();
    ctx.arc(px,py,6,0,Math.PI*2);
    ctx.fill();

  }, [statevector]);

  return (

    <div style={{padding:"20px"}}>

      <h3 style={{color:"white"}}>
        Bloch Sphere
      </h3>

      <canvas ref={canvasRef}></canvas>

    </div>

  );
}