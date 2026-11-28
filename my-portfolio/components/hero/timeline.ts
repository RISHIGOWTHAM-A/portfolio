// Shared timeline for the intro animation (seconds, from Canvas mount)
export const T = {
  enter: 0.55, // rock enters the frame
  impact: 1.75, // rock reaches the break point and fractures
  settle: 3.3, // name is formed -> DOM name fades in, particles start fading
  gone: 4.05, // particles fully gone
  end: 4.35, // PORTFOLIO + surrounding UI reveals
};

export const NAME = "Rishigowtham A";

// World-space point where the rock breaks apart (slightly left of center)
export const BREAK_POINT: [number, number, number] = [-0.72, -0.05, 0];
