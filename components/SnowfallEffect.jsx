
"use client"

import Snowfall from "react-snowfall"

const SnowfallEffect = () => {
  return (
    <Snowfall
      color="#ffffff"
      snowflakeCount={150}
      speed={[0.5, 2]}
      wind={[0, 2.5]}
      radius={[0.5, 2]}
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        top: 0,
        left: 0,
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  )
}

export default SnowfallEffect
