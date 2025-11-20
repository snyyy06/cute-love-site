import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Clean, fixed single-file React component for Love Theme Website
function LoveThemeSite() {
  const [screen, setScreen] = useState("intro");

  const couplePic = "/mnt/data/7b8a0f05-d5e2-4207-8845-9cc0148c23c4.jpg"; // uploaded by you
  const chibiGif = "https://i.pinimg.com/originals/64/d2/44/64d244dedbce37f688a9c2555d13b45a.gif"; // chibi

  /* ---------- HEART CURSOR (outline heart) ---------- */
  useEffect(() => {
    const handleMove = (e) => {
      const heart = document.createElement("div");
      heart.textContent = "♡";
      heart.style.position = "fixed";
      heart.style.left = e.clientX + "px";
      heart.style.top = e.clientY + "px";
      heart.style.pointerEvents = "none";
      heart.style.transform = "translate(-50%, -50%) scale(1)";
      heart.style.fontSize = "20px";
      heart.style.color = "#ff3b6b";
      heart.style.opacity = "1";
      heart.style.lineHeight = "1";
      heart.style.userSelect = "none";
      heart.style.textShadow = "0 6px 14px rgba(255,90,130,0.35)";
      heart.style.transition = "transform 600ms ease-out, opacity 600ms ease-out, top 600ms ease-out, left 600ms ease-out";
      heart.style.zIndex = 99999; // make sure it's visible above overlays
      document.body.appendChild(heart);

      requestAnimationFrame(() => {
        heart.style.top = e.clientY - 40 + "px";
        heart.style.transform = "translate(-50%, -50%) scale(1.6)";
        heart.style.opacity = "0";
      });

      setTimeout(() => {
        if (heart && heart.parentNode) heart.parentNode.removeChild(heart);
      }, 700);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  /* ---------- Helper: nicer heart particles explosion (radial, natural) ---------- */
  function HeartBurst({ count = 60, spread = 300, area = { x: 50, y: 40 }, duration = 1800 }) {
    const [drops, setDrops] = useState([]);

    useEffect(() => {
      const arr = Array.from({ length: count }).map(() => ({
        id: Math.random().toString(36).slice(2),
        startLeft: 50 + (Math.random() - 0.5) * area.x, // percent
        startTop: 35 + (Math.random() - 0.5) * area.y,
        dx: (Math.random() - 0.5) * spread, // px
        dy: -Math.random() * (spread * 0.8) - 80, // px upward
        rotate: Math.random() * 360,
        delay: Math.random() * 0.15,
      }));
      setDrops(arr);
      const t = setTimeout(() => setDrops([]), duration + (count * 10));
      return () => clearTimeout(t);
    }, [count, spread, area.x, area.y, duration]);

    return (
      <div className="pointer-events-none fixed inset-0 z-50">
        {drops.map((d) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.6, rotate: 0 }}
            animate={{ opacity: [1, 1, 0], x: d.dx, y: d.dy, scale: [1, 1.12, 0.9], rotate: d.rotate }}
            transition={{ duration: 1.6, delay: d.delay, ease: "easeOut" }}
            style={{ position: "absolute", left: `${d.startLeft}%`, top: `${d.startTop}%`, transform: "translate(-50%,-50%)" }}
          >
            <div style={{ fontSize: 26, textShadow: "0 8px 22px rgba(255,100,150,0.28)" }}>💖</div>
          </motion.div>
        ))}
      </div>
    );
  }

  /* ---------- Floating Hearts (after explosion, gentle floaters) ---------- */
  function FloatingHearts({ count = 30, life = 4000 }) {
    const [drops, setDrops] = useState([]);

    useEffect(() => {
      const arr = Array.from({ length: count }).map(() => ({
        id: Math.random().toString(36).slice(2),
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        size: 14 + Math.random() * 18,
      }));
      setDrops(arr);
      const t = setTimeout(() => setDrops([]), life + 600);
      return () => clearTimeout(t);
    }, [count, life]);

    return (
      <div className="pointer-events-none fixed inset-0 z-40">
        {drops.map((d) => (
          <motion.div
            key={d.id}
            initial={{ y: 0, opacity: 0, scale: 0.6 }}
            animate={{ y: -420 - Math.random() * 200, opacity: [0.9, 0.8, 0], scale: [1, 1.05, 0.9] }}
            transition={{ duration: 3 + Math.random() * 2, delay: d.delay, ease: "easeOut" }}
            style={{ position: "absolute", left: `${d.left}%`, bottom: -20 }}
          >
            <div style={{ fontSize: d.size, textShadow: "0 8px 20px rgba(255,120,160,0.18)" }}>💗</div>
          </motion.div>
        ))}
      </div>
    );
  }

  /* ---------- UNLOCK THE SMILE (lock tap reveal, 10 taps, zoom-in) ---------- */
  function UnlockSmile() {
    const [clicks, setClicks] = useState(0);
    const [unlocked, setUnlocked] = useState(false);
    const [showOpenLock, setShowOpenLock] = useState(false);
    const required = 10;

    const closedLock = "https://i.pinimg.com/736x/77/c0/07/77c00754734d42342ec294f6392f5766.jpg";
    //const openLock = "https://lh3.googleusercontent.com/gg/AIJ2gl8cmIMqmjTc3gVbbaMfszBT7SCwzSbmSMpeX_FHed2jFtaNztoeRr1vD8MD2G3WjzDd4x43k-6XBGyy0wEKLNSt6kiFZwTnc-G8S-cjOuE4_3Dqj6JysAUTOOF7JXmr6FylEKyb8OTHTcGK9osIFFWGNOi8C4Xv9tRvFmn-09iq2ANUtF6hHm4Et16cyvBnSByJ7_v2n5hajtYji8oJEVBUSqoX-tqobrtlZg_Rj52e1UOf7-SzE1y_c40oWC7O73zPKPKmkECF_ME4lNH2IJR229VdlkZePFx9Ohufim9oXzpzs27JNOSmaEEdZARImHkZWszE-4wXj3lAH_vR4BTC=s1024-rj"; // uploaded by you

    // dynamic message
    const msg = (() => {
      if (unlocked) return "Unlocked!";
      if (clicks === 0) return "Tap the lock babyyy 😤💗";
      if (clicks < Math.ceil(required * 0.3)) return "Almostttt… 💗";
      if (clicks < Math.ceil(required * 0.7)) return "Just one moreeee… 💕";
      if (clicks < required) return "Last few taps babyyy 😽💞";
      return "Unlocked!";
    })();

    // handle lock tap
    const handleLockTap = () => {
      if (unlocked) return;
      setClicks((c) => {
        const nc = Math.min(required, c + 1);
        // on final tap
        if (nc === required) {
          // briefly show open lock then reveal picture
          setShowOpenLock(true);
          setTimeout(() => {
            setShowOpenLock(false);
            setUnlocked(true);
          }, 450);
        }
        return nc;
      });
    };

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6" style={{ background: "linear-gradient(180deg, #ffd6e8 0%, #ffbedc 50%, #ffaad4 100%)" }}>
        <h2 className="text-2xl md:text-3xl font-extrabold text-pink-600 mb-4 text-center px-4">Your babyyy wants to cheer you upppp… but first you have to unlock the smile 😤💗</h2>

        {/* lock area */}
        {!unlocked && (
          <div className="flex flex-col items-center gap-4">
            <motion.img
              key={clicks}
              src={closedLock}
              alt="lock"
              onClick={handleLockTap}
              className="w-40 h-auto rounded-md shadow-lg cursor-pointer"
              animate={clicks > 0 ? { scale: [1, 1.08, 1], rotate: [0, -6, 6, 0] } : { scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />

            <div className="text-sm text-gray-600">Taps: {clicks} / {required}</div>
          </div>
        )}

        {/* revealed picture */}
        {unlocked && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="mt-6 flex flex-col items-center gap-4">
            <motion.img src={couplePic} alt="you two" style={{ width: 360, height: 360, objectFit: "cover", borderRadius: 16 }} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1 }} />
            <div className="text-sm text-gray-600">SEE, YOU LOOK SO CUTEEEE WHEN YOU SMILEEEE 😭💗</div>
            <button onClick={() => setScreen("menu")} className="mt-4 px-6 py-2 bg-pink-500 text-white rounded-full shadow">Back to Menu</button>
          </motion.div>
        )}

        {/* caption/message */}
        <p className="mt-6 text-lg text-pink-500 font-semibold min-h-[1.5rem]">{msg}</p>
      </div>
    );
  }

  /* ---------- MINI COUPLE QUIZ (replaces Letter) ---------- */
  function MiniQuiz() {
    const [step, setStep] = useState(0);
    const [showAsset, setShowAsset] = useState(null); // {type, src, text, correct}
    const [selected, setSelected] = useState(null);   // <-- NEW: track selected button

    const assets = {
      q1Correct: "https://i.pinimg.com/originals/a1/30/9f/a1309f4feb1c68fde20a409831522d30.gif",
      q1Wrong: "https://i.pinimg.com/originals/2c/aa/45/2caa45ee0024e7a0fa1b434c5a7bba61.gif",
      q2You: "https://i.pinimg.com/originals/e5/c3/22/e5c32267d6bf176417e36408469e544b.gif",
      q2Me: "https://i.pinimg.com/1200x/7b/c3/5d/7bc35de623bfe1f370043d2b51082a4b.jpg",
      q3You: "https://i.pinimg.com/originals/66/17/a9/6617a92d7a012dce46f8080bd3742908.gif",
      q3Me: "https://i.pinimg.com/originals/d3/05/4c/d3054c4f4eca80b1cf4e15ce0ace53e8.gif",
      finalChibi: chibiGif,
    };

    function decorate(btn) {
      if (selected === btn) return "bg-pink-400 text-white";
      return "bg-white";
    }

    function lockButtons() {
      return showAsset !== null;
    }

    function handleQ1(choice) {
      if (lockButtons()) return;
      setSelected(choice);
      if (choice === "both") {
        setShowAsset({ type: "img", src: assets.q1Correct, text: "Awwww SAME HEARTS SAME TIME 💗✨", correct: true });
      } else {
        setShowAsset({ type: "img", src: assets.q1Wrong, text: "LIEEEEE DETECTED 🚨😤💘 Try again cutiee!", correct: false });
      }
    }

    function handleQ2(choice) {
      if (lockButtons()) return;
      setSelected(choice);
      if (choice === "you") {
        setShowAsset({ type: "img", src: assets.q2You, text: "Awwww YOU THINK SO?? COME HERE RN 😚💋💗", correct: true });
      } else {
        setShowAsset({ type: "img", src: assets.q2Me, text: "WHAT DID YOU JUST SAYYYYY???", correct: false });
      }
    }

    function handleQ3(choice) {
      if (lockButtons()) return;
      setSelected(choice);
      if (choice === "me") {
        setShowAsset({ type: "img", src: assets.q3Me, text: "YESSSSSS MYYY CUTIEEEEEEEE", correct: true });
      } else {
        setShowAsset({ type: "img", src: assets.q3You, text: "BRUH HAVE YOU SEEN YOURSELF???", correct: false });
      }
    }

    function onNext() {
      setShowAsset(null);
      setSelected(null);
      setStep((s) => s + 1);
    }

    function onTryAgain() {
      setShowAsset(null);
      setSelected(null);
    }

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-pink-200 via-pink-100 to-pink-50 text-center">
        <h2 className="text-2xl font-bold text-pink-600 mb-6">You vs Me — Cute Couple Quiz 💗</h2>

        {step === 0 && (
          <div className="max-w-xl">
            <div className="mb-4 text-lg">Who fell first? 😏</div>
            <div className="flex gap-3 justify-center mb-6">
              <button onClick={() => handleQ1("you")} className={`px-4 py-2 rounded-full ${decorate("you")}`} >You</button>
              <button onClick={() => handleQ1("me")} className={`px-4 py-2 rounded-full ${decorate("me")}`} >Me</button>
              <button onClick={() => handleQ1("both")} className={`px-4 py-2 rounded-full ${decorate("both")}`} >Both at the same time</button>
              <button onClick={() => handleQ1("not")} className={`px-4 py-2 rounded-full ${decorate("not")}`} >Not sure</button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="max-w-xl">
            <div className="mb-4 text-lg">Who kisses better? 😘</div>
            <div className="flex gap-3 justify-center mb-6">
              <button onClick={() => handleQ2("you")} className={`px-4 py-2 rounded-full ${decorate("you")}`} >You</button>
              <button onClick={() => handleQ2("me")} className={`px-4 py-2 rounded-full ${decorate("me")}`} >Me</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-xl">
            <div className="mb-4 text-lg">Who is cuter? 🥺✨</div>
            <div className="flex gap-3 justify-center mb-6">
              <button onClick={() => handleQ3("you")} className={`px-4 py-2 rounded-full ${decorate("you")}`} >You</button>
              <button onClick={() => handleQ3("me")} className={`px-4 py-2 rounded-full ${decorate("me")}`} >Me</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center gap-4">
            <img src={assets.finalChibi} alt="hug" className="w-48 h-48 rounded-xl shadow-lg" />
            <div className="text-2xl font-bold text-pink-600">YOUR BABY LOVES YOU MOSTTTT 💗✨</div>
            <div className="flex gap-3 mt-4">
              <button onClick={() => { setScreen("menu"); }} className="px-4 py-2 bg-pink-500 text-white rounded-full">Back to Menu</button>
              <button onClick={() => { setScreen("surprise"); }} className="px-4 py-2 bg-white rounded-full">Quick Surprise</button>
            </div>
          </div>
        )}

        {/* show assets (gif/img/video) for feedback */}
        <AnimatePresence>
          {showAsset && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6">
              {showAsset.type === "img" && <img src={showAsset.src} alt="resp" className="w-64 h-40 object-cover rounded-lg mx-auto shadow" />}
              {showAsset.type === "video" && (
                <video src={showAsset.src} controls className="w-64 h-40 object-cover rounded-lg mx-auto shadow" />
              )}
              <div className="mt-3 font-semibold text-pink-600">{showAsset.text}</div>

              <div className="mt-4 flex gap-3 justify-center">
                {showAsset.correct ? (
                  <button onClick={onNext} className="px-4 py-2 bg-pink-500 text-white rounded-full">Next</button>
                ) : (
                  <button onClick={onTryAgain} className="px-4 py-2 bg-pink-500 text-white rounded-full">Try Again</button>
                )}

                <button onClick={() => setScreen("menu")} className="px-4 py-2 bg-white rounded-full">Back to Menu</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8">
          <button onClick={() => setScreen("menu")} className="px-4 py-2 bg-white rounded-full shadow text-gray-700">Back</button>
        </div>
      </div>
    );
  }

  /* ---------- LOVE METER (cleaned: stable RAF + freeze at 100) ---------- */
  function LoveMeter() {
    const [value, setValue] = useState(0);
    const [pressing, setPressing] = useState(false);
    const [exploded, setExploded] = useState(false);
    const rafRef = useRef(null);

    useEffect(() => {
      function tick() {
        setValue((v) => {
          let nv = v;
          if (v >= 100) {
            nv = 100;
            if (!exploded) setExploded(true);
            return nv;
          }
          if (pressing) {
            // slow fill
            nv = Math.min(100, +(v + 0.12).toFixed(3));
          } else {
            // faster drop when not pressing
            nv = Math.max(0, +(v - 0.9).toFixed(3));
          }
          return nv;
        });
        rafRef.current = requestAnimationFrame(tick);
      }

      rafRef.current = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafRef.current);
    }, [pressing, exploded]);

    useEffect(() => {
      // Stop draining after reached 100 until reset
      if (exploded) setPressing(false);
    }, [exploded]);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-rose-300 via-rose-200 to-rose-100 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-pink-600 mb-6">Your babyyy is sending you loveeee… hold to charge it 💗⚡</h2>

        <div className="w-80 h-8 bg-white rounded-full shadow-inner overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-pink-400 to-rose-400" style={{ width: `${value}%` }} animate={{ width: `${value}%` }} />
        </div>

        <div className="mt-6 text-sm text-gray-600">Charge: {Math.round(value)}%</div>

        <div className="mt-6">
          <button
            onMouseDown={() => setPressing(true)}
            onMouseUp={() => setPressing(false)}
            onMouseLeave={() => setPressing(false)}
            onTouchStart={() => setPressing(true)}
            onTouchEnd={() => setPressing(false)}
            className={`px-8 py-3 rounded-full shadow-lg text-lg ${exploded ? 'bg-gray-300 text-gray-700' : 'bg-pink-500 text-white'}`}
          >
            {exploded ? "Charged 💞" : "Hold me babyyy 💞"}
          </button>
        </div>

        {exploded && (
          <div className="mt-8">
            <HeartBurst count={140} spread={420} area={{ x: 140, y: 40 }} duration={2800} />
            <FloatingHearts count={120} life={6000} />
            <div className="text-xl text-pink-600 font-bold mt-4">Overflowing with love!! 💖</div>
            <div className="mt-4 flex gap-3 justify-center">
              <button onClick={() => { setScreen("menu"); setExploded(false); setValue(0); }} className="px-4 py-2 bg-pink-500 text-white rounded-full">Back</button>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button onClick={() => setScreen("menu")} className="px-4 py-2 bg-white rounded-full shadow text-gray-700">Back to Menu</button>
        </div>
      </div>
    );
  }

  /* ---------- QUICK SURPRISE (6 tiles scramble animation) ---------- */
  function QuickSurprise() {
    const [tiles, setTiles] = useState([]);
    const [revealed, setRevealed] = useState({});
    const [couponFound, setCouponFound] = useState(false);
    const [showTryAgain, setShowTryAgain] = useState(false);

    useEffect(() => {
      const base = [
        { id: 0, text: "You are adorable" },
        { id: 1, text: "I miss your smile" },
        { id: 2, text: "You are my favorite" },
        { id: 3, text: "Cute as ever" },
        { id: 4, text: "I love your laugh" },
        { id: 5, text: "YOU WON: UNLIMITED KISSES COUPON" },
      ];
      shuffleAndSet(base);
    }, []);

    function shuffleAndSet(arr) {
      const shuffled = arr
        .map((a) => ({ ...a, rand: Math.random() }))
        .sort((x, y) => x.rand - y.rand)
        .map((x, i) => ({ ...x, pos: i }));
      setTiles(shuffled);
      setRevealed({});
      setCouponFound(false);
      setShowTryAgain(false);
    }

    const handlePick = (index) => {
      if (showTryAgain || couponFound) return;
      const t = tiles[index];
      setRevealed({ [index]: true });
      if (t.text.includes("COUPON")) {
        setCouponFound(true);
      } else {
        setTimeout(() => setShowTryAgain(true), 400);
      }
    };

    const tryAgain = () => {
      shuffleAndSet(tiles);
    };

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-pink-200 via-pink-100 to-pink-50 text-center">
        <h2 className="text-2xl font-bold text-pink-600 mb-4">Quick surprise — tap a tile 💗</h2>

        <div className="grid grid-cols-3 gap-4 max-w-xl">
          {tiles.map((it, i) => (
            <motion.button
              key={it.id}
              layout
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePick(i)}
              className="p-6 bg-white rounded-xl shadow-lg min-h-[84px] flex items-center justify-center"
            >
              {!revealed[i] ? <div className="text-2xl">🎴</div> : <div className="text-pink-600 font-medium text-center">{it.text}</div>}
            </motion.button>
          ))}
        </div>

        {couponFound && (
          <div className="mt-6 text-center">
            <div className="text-2xl text-pink-600 font-bold">YAYYY you found the UNLIMITED KISSES COUPON 💋</div>
            <div className="mt-2">Redeem anytime, anywhere — show this to your baby for kisses!</div>
            <button onClick={() => setScreen("menu")} className="mt-4 px-4 py-2 bg-pink-500 text-white rounded-full">Done</button>
          </div>
        )}

        {showTryAgain && !couponFound && (
          <div className="mt-6 max-w-md bg-white p-4 rounded-xl shadow-lg">
            <div className="font-semibold text-pink-600">Oops! No coupon this time 😿</div>
            <div className="text-sm text-gray-600 mt-2">To try again, please send her an "I Love You" message — then click "I sent it" below to reshuffle.</div>
            <div className="mt-4 flex gap-3 justify-center">
              <button onClick={tryAgain} className="px-4 py-2 rounded-full bg-pink-500 text-white">I sent it</button>
              <button onClick={() => setScreen("menu")} className="px-4 py-2 rounded-full bg-gray-100">Give up</button>
            </div>
          </div>
        )}

        <div className="mt-6">
          <button onClick={() => setScreen("menu")} className="px-4 py-2 bg-white rounded-full shadow text-gray-700">Back to Menu</button>
        </div>
      </div>
    );
  }

  /* ---------- MENU & ROUTING ---------- */
  function MenuScreen() {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "radial-gradient(circle at 20% 10%, rgba(255,230,245,0.8), transparent 8%), radial-gradient(circle at 80% 90%, rgba(255,240,250,0.85), transparent 10%), linear-gradient(180deg, #ffd6e8 0%, #ffc2dd 50%, #ffb3d6 100%)" }}>
        <style>{`
          @keyframes floaty { 0% { transform: translateY(0);} 50% { transform: translateY(-8px);} 100% { transform: translateY(0);} }
          .glitter { position: absolute; inset:0; background-image: radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px); background-size: 6px 6px; opacity:0.06; pointer-events: none; }
        `}</style>

        <div className="glitter" />

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-10 rounded-3xl shadow-xl max-w-xl w-full" style={{ position: "relative", zIndex: 2 }}>
          <motion.img src={chibiGif} className="w-32 h-32 object-cover rounded-2xl mx-auto mb-6 shadow" alt="chibi" style={{ animation: "floaty 2.6s ease-in-out infinite" }} />

          <h2 className="text-3xl font-extrabold text-pink-600 mb-4">Your babyyy wants to cheer you upppp 💗</h2>

          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => setScreen("unlock")} className="px-6 py-3 bg-pink-400 text-white rounded-xl shadow">Unlock the Smile</button>
            <button onClick={() => setScreen("quiz")} className="px-6 py-3 bg-pink-400 text-white rounded-xl shadow">Mini Couple Quiz</button>
            <button onClick={() => setScreen("lovemeter")} className="px-6 py-3 bg-pink-400 text-white rounded-xl shadow">Love Meter</button>
            <button onClick={() => setScreen("surprise")} className="px-6 py-3 bg-pink-400 text-white rounded-xl shadow">Quick Surprise</button>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <button onClick={() => setScreen("intro")} className="px-4 py-2 bg-white rounded-full shadow text-gray-700">Back</button>
          </div>
        </motion.div>
      </div>
    );
  }

  // routing
  if (screen === "intro") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6" style={{ background: "radial-gradient(circle at 30% 10%, rgba(255,230,245,0.9), transparent 6%), linear-gradient(180deg, #ffd6e8 0%, #ffc2dd 50%, #ffb3d6 100%)" }}>
        <motion.img src={chibiGif} alt="chibi" className="w-48 mb-6 drop-shadow-lg rounded-xl" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 150 }} style={{ animation: "floaty 2.6s ease-in-out infinite" }} />

        <h1 className="text-4xl font-extrabold text-pink-600 mb-4 drop-shadow">Are you saddd babyyy??? 😿💗</h1>

        <button onClick={() => setScreen("menu")} className="px-8 py-4 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600 transition text-xl">Click here 💕</button>
      </div>
    );
  }

  if (screen === "menu") return <MenuScreen />;
  if (screen === "unlock") return <UnlockSmile />;
  if (screen === "quiz") return <MiniQuiz />;
  if (screen === "lovemeter") return <LoveMeter />;
  if (screen === "surprise") return <QuickSurprise />;

  return <MenuScreen />;
}

export default LoveThemeSite;
