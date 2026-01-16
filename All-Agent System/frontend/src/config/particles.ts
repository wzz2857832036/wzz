export const particlesConfig = {
  background: {
    color: {
      value: "#006eadff",
    },
  },
  fpsLimit: 120,
  interactivity: {
    events: {
      onClick: {
        enable: true,
        mode: "push",
      },
      onHover: {
        enable: true,
        mode: "attract",
      },
    },
    modes: {
      push: {
        quantity: 4,
      },
      repulse: {
        distance: 200,
        duration: 0.4,
      },
      grab: {
        distance: 200,
        links: {
          opacity: 0.5,
        },
      },
      attract: {
        distance: 200,
        duration: 0.4,
        factor: 5,
        speed: 1,
        maxSpeed: 50,
        easing: "ease-out-quad",
      },
    },
  },
  particles: {
    color: {
      value: "#e3ff43ff", // Light gray
    },
    links: {
      color: "#ffffffff",
      distance: 150,
      enable: true,
      opacity: 0.5,
      width: 1,
    },
    move: {
      direction: "none",
      enable: true,
      outModes: {
        default: "bounce",
      },
      random: false,
      speed: 2,
      straight: false,
    },
    number: {
      density: {
        enable: true,
        area: 800,
      },
      value: 80,
    },
    opacity: {
      value: 0.5,
    },
    shape: {
      type: "circle",
    },
    size: {
      value: { min: 1, max: 5 },
    },
  },
  detectRetina: true,
};
