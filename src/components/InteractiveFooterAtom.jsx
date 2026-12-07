import { useRef } from 'react';
import { RotateCcw } from 'lucide-react';

export default function InteractiveFooterAtom() {
  const sceneRef = useRef(null);
  const anglesRef = useRef({ x: -8, y: 0, z: 0 });
  const dragRef = useRef(null);

  function setAngles(angles) {
    anglesRef.current = angles;
    const scene = sceneRef.current;
    scene?.style.setProperty('--atom-rotate-x', `${angles.x}deg`);
    scene?.style.setProperty('--atom-rotate-y', `${angles.y}deg`);
    scene?.style.setProperty('--atom-rotate-z', `${angles.z}deg`);
  }

  function startDrag(event) {
    if (event.button !== undefined && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      origin: { ...anglesRef.current },
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveAtom(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (event.shiftKey) {
      setAngles({ ...drag.origin, z: drag.origin.z + dx * 0.7 });
    } else {
      setAngles({
        x: Math.max(-70, Math.min(70, drag.origin.x - dy * 0.68)),
        y: drag.origin.y + dx * 0.68,
        z: drag.origin.z,
      });
    }
  }

  function stopDrag(event) {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
  }

  function handleKeyDown(event) {
    const step = event.shiftKey ? 15 : 7;
    const current = anglesRef.current;
    const changes = {
      ArrowUp: { x: current.x - step },
      ArrowDown: { x: current.x + step },
      ArrowLeft: { y: current.y - step },
      ArrowRight: { y: current.y + step },
    };
    if (changes[event.key]) {
      event.preventDefault();
      setAngles({ ...current, ...changes[event.key] });
    }
  }

  function resetAtom() {
    setAngles({ x: 0, y: 0, z: 0 });
  }

  return <>
    <div
      ref={sceneRef}
      className="atom-illustration atom-illustration--interactive"
      role="img"
      aria-label="Modelo 3D del átomo de neón. Arrastra para girarlo; también puedes usar las flechas del teclado."
      tabIndex={0}
      onPointerDown={startDrag}
      onPointerMove={moveAtom}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onLostPointerCapture={() => { dragRef.current = null; }}
      onKeyDown={handleKeyDown}
    >
      <div className="atom-orbit ao1"><i /></div>
      <div className="atom-orbit ao2"><i /></div>
      <div className="atom-orbit ao3"><i /></div>
      <div className="atom-center">Ne</div>
    </div>
    <button className="footer-atom-reset" type="button" onClick={resetAtom} aria-label="Centrar el átomo" title="Centrar el átomo"><RotateCcw size={13} /></button>
    <span className="footer-atom-hint">ARRASTRA PARA GIRAR · MAYÚS + ARRASTRA = Z</span>
  </>;
}
