import { useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import schoolEmblem from '../assets/emblema-mayaje-interactivo.webp';

const elements = [
  ['H', 1], ['He', 2], ['Li', 3], ['C', 6], ['N', 7], ['O', 8],
  ['Na', 11], ['Mg', 12], ['Si', 14], ['Fe', 26], ['Cu', 29], ['Au', 79],
];

export default function SchoolHero({ onOpenStory }) {
  const heroRef = useRef(null);
  const emblemRef = useRef(null);
  const cursorRef = useRef(null);
  const positionRef = useRef(null);
  const elementIndexRef = useRef(0);
  const rotationRef = useRef({ x: 4, y: -9, z: 0 });
  const dragRef = useRef(null);
  const suppressStoryClickRef = useRef(false);

  function applyRotation(rotation) {
    rotationRef.current = rotation;
    const seal = emblemRef.current;
    seal?.style.setProperty('--logo-rotate-x', `${rotation.x}deg`);
    seal?.style.setProperty('--logo-rotate-y', `${rotation.y}deg`);
    seal?.style.setProperty('--logo-rotate-z', `${rotation.z}deg`);
  }

  function startDrag(event) {
    if (event.button !== undefined && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      origin: { ...rotationRef.current },
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function dragLogo(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 5) drag.moved = true;
    if (!drag.moved) return;

    if (event.shiftKey) {
      applyRotation({ ...drag.origin, z: drag.origin.z + dx * 0.55 });
    } else {
      applyRotation({ x: drag.origin.x - dy * 0.58, y: drag.origin.y + dx * 0.58, z: drag.origin.z });
    }
  }

  function stopDrag(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (drag.moved) suppressStoryClickRef.current = true;
    dragRef.current = null;
  }

  function cancelDrag() {
    dragRef.current = null;
  }

  function resetLogo() {
    suppressStoryClickRef.current = false;
    applyRotation({ x: 0, y: 0, z: 0 });
  }

  function handleSealClick() {
    if (suppressStoryClickRef.current) {
      suppressStoryClickRef.current = false;
      return;
    }
    onOpenStory();
  }

  function handleSealKeyDown(event) {
    const step = event.shiftKey ? 15 : 7;
    const current = rotationRef.current;
    const changes = {
      ArrowUp: { x: current.x - step },
      ArrowDown: { x: current.x + step },
      ArrowLeft: { y: current.y - step },
      ArrowRight: { y: current.y + step },
    };
    if (changes[event.key]) {
      event.preventDefault();
      applyRotation({ ...current, ...changes[event.key] });
    }
  }

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return;
    const bounds = heroRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroRef.current.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    heroRef.current.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
    emblemRef.current?.style.setProperty('--logo-x', `${x * 17}px`);
    emblemRef.current?.style.setProperty('--logo-y', `${y * 13}px`);

    if (cursorRef.current) {
      cursorRef.current.style.left = `${event.clientX}px`;
      cursorRef.current.style.top = `${event.clientY}px`;
      cursorRef.current.style.opacity = '1';
    }

    const previous = positionRef.current;
    if (!previous || Math.hypot(event.clientX - previous.x, event.clientY - previous.y) > 42) {
      positionRef.current = { x: event.clientX, y: event.clientY };
      elementIndexRef.current = (elementIndexRef.current + 1) % elements.length;
      const [symbol, number] = elements[elementIndexRef.current];
      if (cursorRef.current) {
        cursorRef.current.dataset.symbol = symbol;
        cursorRef.current.dataset.number = number;
        cursorRef.current.setAttribute('aria-label', `Elemento ${symbol}, número atómico ${number}`);
      }
    }
  }

  function handlePointerLeave() {
    cursorRef.current?.style.setProperty('opacity', '0');
    emblemRef.current?.style.setProperty('--logo-x', '0px');
    emblemRef.current?.style.setProperty('--logo-y', '0px');
    positionRef.current = null;
  }

  return (
    <div
      ref={heroRef}
      className="school-hero-art"
      aria-label="Emblema interactivo del Centro Educativo MAYAJE"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="school-hero-art__halo" />
      <div className="hero-chemistry" aria-hidden="true">
        <div className="hero-periodic-glass"><i>H</i><i>He</i><i>Li</i><i>Be</i><i>B</i><i>C</i><i>N</i><i>O</i></div>
        <svg className="hero-molecule hero-molecule--left" viewBox="0 0 240 210" fill="none">
          <g stroke="url(#molecule-glow-a)" strokeWidth="3">
            <path d="m32 107 42-58 68 9 37 62-41 57-68-8zM74 49l-8-34m68 43 30-35m9 97 35 5m-77 52-9 28m-66-87-37 15" />
          </g>
          <g fill="#a9e6ff" filter="url(#molecule-soft-glow-a)"><circle cx="32" cy="107" r="8"/><circle cx="74" cy="49" r="8"/><circle cx="142" cy="58" r="8"/><circle cx="179" cy="120" r="8"/><circle cx="138" cy="177" r="8"/><circle cx="70" cy="169" r="8"/><circle cx="66" cy="15" r="8"/><circle cx="172" cy="23" r="8"/><circle cx="214" cy="125" r="8"/><circle cx="129" cy="205" r="8"/><circle cx="-3" cy="122" r="8"/></g>
          <defs><linearGradient id="molecule-glow-a" x1="30" y1="20" x2="205" y2="190" gradientUnits="userSpaceOnUse"><stop stopColor="#8deaff"/><stop offset="1" stopColor="#2879ff" stopOpacity=".3"/></linearGradient><filter id="molecule-soft-glow-a" x="-35" y="-17" width="285" height="260" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="7"/></filter></defs>
        </svg>
        <svg className="hero-flask" viewBox="0 0 230 280" fill="none">
          <defs><linearGradient id="flask-glass" x1="47" y1="30" x2="174" y2="242" gradientUnits="userSpaceOnUse"><stop stopColor="#d8f9ff" stopOpacity=".9"/><stop offset=".34" stopColor="#52cfff" stopOpacity=".44"/><stop offset="1" stopColor="#2875ff" stopOpacity=".72"/></linearGradient><linearGradient id="flask-liquid" x1="115" y1="165" x2="115" y2="251" gradientUnits="userSpaceOnUse"><stop stopColor="#28d5ff" stopOpacity=".15"/><stop offset="1" stopColor="#0968ff" stopOpacity=".78"/></linearGradient></defs>
          <path d="M79 24h72m-60 2v80l-54 91c-14 24 3 55 31 55h114c28 0 45-31 31-55l-54-91V26" fill="url(#flask-liquid)" fillOpacity=".4" stroke="url(#flask-glass)" strokeWidth="5"/>
          <path d="M58 177c27-12 50 8 78-1 21-7 38-8 60 2l24 40c7 13-2 28-17 28H37c-15 0-24-15-17-28z" fill="url(#flask-liquid)"/>
          <path d="M47 176c27-10 51 8 78 0 23-7 45-9 65 1" stroke="#9cf3ff" strokeWidth="3" strokeLinecap="round"/>
          <path d="M68 116h94" stroke="#b8f5ff" strokeOpacity=".6" strokeWidth="3"/>
          <circle cx="85" cy="205" r="5" fill="#c3fbff"/><circle cx="146" cy="190" r="4" fill="#c3fbff"/><circle cx="121" cy="222" r="3" fill="#c3fbff"/>
        </svg>
        <div className="hero-light-wave" />
      </div>
      <div className="school-hero-art__spotlight" />
      <div className="school-hero-art__shade" />
      <div className="school-hero-art__orbit school-hero-art__orbit--one" />
      <div className="school-hero-art__orbit school-hero-art__orbit--two" />
      <button
        ref={emblemRef}
        className="school-hero-art__seal"
        type="button"
        onClick={handleSealClick}
        onPointerDown={startDrag}
        onPointerMove={dragLogo}
        onPointerUp={stopDrag}
        onPointerCancel={cancelDrag}
        onLostPointerCapture={cancelDrag}
        onKeyDown={handleSealKeyDown}
        style={{ '--emblem-image': `url("${schoolEmblem}")`, '--logo-rotate-x': '4deg', '--logo-rotate-y': '-9deg', '--logo-rotate-z': '0deg' }}
        aria-label="Abrir la historia del Centro Educativo MAYAJE"
        aria-description="Arrastra para girar en tres dimensiones. Mantén Mayús mientras arrastras para girar sobre el eje Z. Usa las flechas del teclado para cambiar el ángulo."
        title="Arrastra para girar en 3D. Mayús + arrastra para inclinar el logo. Pulsa sin arrastrar para leer la historia."
      >
        <img src={schoolEmblem} alt="Emblema del Centro Educativo MAYAJE" />
      </button>
      <button className="school-hero-art__reset" type="button" onClick={resetLogo} aria-label="Centrar el logo" title="Centrar el logo"><RotateCcw size={14} /><span>CENTRAR LOGO</span></button>
      <span className="school-hero-art__hint" aria-hidden="true">ARRASTRA PARA GIRAR · PULSA PARA LEER SU HISTORIA <b>↗</b></span>
      <span ref={cursorRef} className="chemical-cursor" data-symbol="H" data-number="1" aria-hidden="true" />
    </div>
  );
}
