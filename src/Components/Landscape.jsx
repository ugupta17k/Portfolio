import { useEffect, useState } from "react";

const noidaClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const snowflakes = Array.from({ length: 42 }, (_, index) => {
  const foreground = index % 3 === 0;
  const size = (index * 19) % 7;
  const pace = (index * 13) % 17;

  return {
    id: index,
    top: `${(index * 43) % 96}%`,
    animationDelay: `-${(index * 3.7) % 15}s`,
    animationDuration: `${foreground ? 4.8 + pace * 0.2 : 9 + pace * 0.46}s`,
    "--flake-size": `${foreground ? 6 + size * 1.4 : 1.4 + size * 0.65}px`,
    "--flake-drift": `${-34 + (index * 29) % 90}px`,
    "--flake-sway": `${8 + (index * 11) % 22}px`,
    "--flake-angle": `${(index * 71) % 180}deg`,
    "--flake-blur": `${foreground ? 0.85 + size * 0.13 : 0.3 + size * 0.1}px`,
    "--flake-opacity": `${foreground ? 0.55 + size * 0.045 : 0.24 + size * 0.045}`,
  };
});

const NoidaTime = () => {
  const [time, setTime] = useState(() => noidaClock.format(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(noidaClock.format(new Date())), 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <time className="landscape-clock" dateTime={time} aria-label={`${time}, India Standard Time`}>
      {time}<span aria-hidden="true">IST</span>
    </time>
  );
};

const Landscape = ({ theme }) => {
  const image = theme === "light" ? "/img/himalayan-day.jpg" : "/img/himalayan-night.jpg";
  return (
    <div className="landscape">
      <img className="landscape-image" src={image} alt="" fetchPriority="high" />
      <div className="landscape-mist" aria-hidden="true" />
      <div className="landscape-snow" aria-hidden="true">
        {snowflakes.map(({ id, ...style }) => (
          <span key={id} style={style} />
        ))}
      </div>
      <NoidaTime />
    </div>
  );
};

export default Landscape;
