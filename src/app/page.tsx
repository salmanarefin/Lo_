"use client";

import { useState, type SyntheticEvent } from "react";

type ButtonPosition = {
  x: number;
  y: number;
} | null;

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState<ButtonPosition>(null);

  const moveNoButton = (
    event?: SyntheticEvent<HTMLButtonElement>
  ): void => {
    event?.preventDefault();
    event?.stopPropagation();

    const buttonWidth = 120;
    const buttonHeight = 55;
    const padding = 18;

    const maximumX = Math.max(
      padding,
      window.innerWidth - buttonWidth - padding
    );

    const maximumY = Math.max(
      padding,
      window.innerHeight - buttonHeight - padding
    );

    const x =
      padding + Math.random() * Math.max(0, maximumX - padding);

    const y =
      padding + Math.random() * Math.max(0, maximumY - padding);

    setNoPosition({ x, y });
  };

  const handleNoClick = (
    event: SyntheticEvent<HTMLButtonElement>
  ): void => {
    // First No click
    if (noCount === 0) {
      setNoCount(1);
      return;
    }

    // Second No click
    if (noCount === 1) {
      setNoCount(2);
      return;
    }

    // After two No clicks, it can no longer be clicked
    moveNoButton(event);
  };

  const handleNoPointerDown = (
    event: React.PointerEvent<HTMLButtonElement>
  ): void => {
    if (noCount >= 2) {
      moveNoButton(event);
    }
  };

  const handleNoPointerEnter = (
    event: React.PointerEvent<HTMLButtonElement>
  ): void => {
    if (noCount >= 2) {
      moveNoButton(event);
    }
  };

  const getQuestionContent = () => {
    if (noCount === 1) {
      return (
        <>
          <p className="smallText">Please think one more time... 🥺</p>

          <h1>
            Please consider again?
            <span>Because I love you.</span>
          </h1>

          <p className="questionText">
            Are you completely sure about your answer, Mun? 🥹
          </p>
        </>
      );
    }

    if (noCount >= 2) {
      return (
        <>
          <p className="smallText">This is your final chance! 😭</p>

          <h1>
            Mun jaan, I will die!
            <span>Please say yes.</span>
          </h1>

          <p className="questionText">
            The “No” button does not agree with you anymore. 😌💕
          </p>
        </>
      );
    }

    return (
      <>
        <p className="smallText">
          I have a very important question...
        </p>

        <h1>
          Mun, do you love me?
          <span>Be honest, babe. 💕</span>
        </h1>

        <p className="questionText">
          Choose your answer carefully. 😌
        </p>
      </>
    );
  };

  if (accepted) {
    return (
      <main className="lovePage successPage">
        <div className="heartRain" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, index) => (
            <span
              key={index}
              className="fallingHeart"
              style={{
                left: `${(index * 37) % 100}%`,
                animationDelay: `${(index % 10) * 0.25}s`,
                animationDuration: `${4 + (index % 5)}s`,
              }}
            >
              ♥
            </span>
          ))}
        </div>

        <section className="loveCard successCard">
          <div className="mainHeart">💖</div>

          <p className="smallText">My favorite answer!</p>

          <h1>
            I knew it, Mun!
            <span>I love you too.</span>
          </h1>

          <p className="loveMessage">
            You make my ordinary days feel special, my difficult days
            feel easier, and my happiest days even more beautiful.
          </p>

          <div className="signature">
            Forever yours
            <strong>Arefin ❤️</strong>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="lovePage">
      <div className="backgroundDecoration" aria-hidden="true">
        <span className="glow glowOne" />
        <span className="glow glowTwo" />
        <span className="glow glowThree" />
      </div>

      <section className="loveCard">
        <div className="heartIcon">♥</div>

        {getQuestionContent()}

        <div className="buttonArea">
          <button
            type="button"
            className="answerButton yesButton"
            onClick={() => setAccepted(true)}
          >
            Yes! 💖
          </button>

          <button
            type="button"
            className={`answerButton noButton ${
              noPosition ? "isRunning" : ""
            }`}
            style={
              noPosition
                ? {
                    left: `${noPosition.x}px`,
                    top: `${noPosition.y}px`,
                  }
                : undefined
            }
            onClick={handleNoClick}
            onPointerDown={handleNoPointerDown}
            onPointerEnter={handleNoPointerEnter}
            onFocus={(event) => {
              if (noCount >= 2) {
                moveNoButton(event);
              }
            }}
            aria-label="No"
          >
            No 🙈
          </button>
        </div>

        {noCount === 1 && (
          <p className="teasingText">
            Wrong answer detected! Please try again. 😏
          </p>
        )}

        {noCount >= 2 && (
          <p className="teasingText">
            You cannot choose “No” anymore! 😂💕
          </p>
        )}
      </section>

      <p className="footerText">
        Made with endless love for Mun ♥
      </p>
    </main>
  );
}