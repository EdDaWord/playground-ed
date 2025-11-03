# Interruptible Spring Animation with Motion.dev

This project demonstrates an interruptible spring animation using Motion.dev's `useAnimate` hook from the `motion/react` package.

## Features

- **Interruptible Animation**: Click anywhere on the screen to move a circle to that position. Click again mid-animation and the circle will smoothly redirect to the new target position.
- **Spring Physics**: Uses realistic spring physics with customized parameters:
  - Stiffness: 100
  - Damping: 15
  - Mass: 3
- **Visual Feedback**: Beautiful gradient background, glowing circle with animation, and clear instructions.

## How It Works

The key to the interruptible animation is Motion.dev's `useAnimate` hook. When you call `animate()` multiple times, it automatically interrupts the previous animation and smoothly transitions to the new target position using spring physics.

```jsx
const [scope, animate] = useAnimate();

const handleClick = (e) => {
  const x = e.clientX - 25; // Center the circle (50px diameter)
  const y = e.clientY - 25;
  
  // Calling animate() again automatically interrupts previous animation
  animate(
    scope.current,
    { x, y },
    {
      type: 'spring',
      stiffness: 100,
      damping: 15,
      mass: 3,
    }
  );
};
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and click anywhere to see the animation in action!

## Tech Stack

- **React**: UI framework
- **Motion.dev**: Animation library (motion/react package)
- **Vite**: Build tool and development server

## Reference

- [Motion.dev useAnimate Documentation](https://motion.dev/docs/react-reduce-bundle-size#useanimate)
