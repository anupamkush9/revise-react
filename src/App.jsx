import React from "react";

export default function App() {

  const images = [];
  for (let index = 0; index < 20; index++) {
    images.push({
      id: index + 1,
      url: `https://picsum.photos/600/400?random=${index + 1}`,
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Image Lazy Loading Demo</h1>
      <p>
        Open DevTools → Network tab and scroll slowly. Images will load as they
        come into view.
      </p>

      {images.map((image) => (
        <div
          key={image.id}
          style={{
            marginBottom: "50px",
          }}
        >
          <h3>Image #{image.id}</h3>

          <img
            src={image.url}
            alt={`Image ${image.id}`}
            loading="lazy"
            width="600"
            height="400"
            style={{
              display: "block",
              borderRadius: "8px",
            }}
          />
        </div>
      ))}
    </div>
  );
}